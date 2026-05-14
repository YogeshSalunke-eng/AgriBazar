package agribazar.serviceimpl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import agribazar.dtos.ChatMessageDto;
import agribazar.dtos.ChatMessageResponseDto;
import agribazar.model.Chat;
import agribazar.model.ChatMessage;
import agribazar.model.ShopProducts;
import agribazar.model.User;
import agribazar.repository.ChatMessageRepository;
import agribazar.repository.Chatrepository;
import agribazar.repository.ShopProductsRepository;
import agribazar.repository.UserRepository;
import agribazar.service.ChatService;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ChatServiceImpl implements ChatService{

    private final ChatMessageRepository messageRepo;
    private final Chatrepository chatRepo;
    private final UserRepository userRepo;
    private final ShopProductsRepository productRepo;
@Override
    public ChatMessage saveMessage(ChatMessageDto dto) {

        User sender = userRepo.findByEmail(dto.getSenderEmail())
                .orElseThrow();

        Chat chat = chatRepo.findByShopProducts_Id(dto.getShopProductsId())
                .orElseGet(() -> {

                    ShopProducts product = productRepo
                            .findById(dto.getShopProductsId())
                            .orElseThrow();

                    Chat newChat = new Chat();

                    newChat.setShopProducts(product);

                    return chatRepo.save(newChat);
                });

        ChatMessage message = new ChatMessage();

        message.setContent(dto.getContent());

        message.setSender(sender);

        message.setChat(chat);

        message.setTimestamp(LocalDateTime.now());

        return messageRepo.save(message);
    }
@Override
public List<ChatMessageResponseDto> getMessages(Long productId) {

    Optional<Chat> optionalChat =
            chatRepo.findByShopProducts_Id(productId);

    if (optionalChat.isEmpty()) {
        return List.of();
    }

    Chat chat = optionalChat.get();

    List<ChatMessage> messages =
            messageRepo.findByChatIdOrderByTimestampAsc(chat.getId());

    return messages.stream()
            .map(msg -> {

                ChatMessageResponseDto dto =
                        new ChatMessageResponseDto();

                dto.setId(msg.getId());

                dto.setContent(msg.getContent());

                dto.setTimestamp(msg.getTimestamp());

                dto.setSenderName(
                        msg.getSender().getName()
                );

                return dto;

            }).toList();
}

@Override
public ChatMessageResponseDto mapToDto(ChatMessage msg) {

    ChatMessageResponseDto dto =
            new ChatMessageResponseDto();

    dto.setId(msg.getId());

    dto.setContent(msg.getContent());

    dto.setTimestamp(msg.getTimestamp());

    dto.setSenderName(
            msg.getSender().getName()
    );

    return dto;
}



}