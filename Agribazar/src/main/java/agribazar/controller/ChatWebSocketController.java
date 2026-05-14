package agribazar.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import agribazar.dtos.ChatMessageResponseDto;
import agribazar.dtos.ChatMessageDto;
import agribazar.model.ChatMessage;
import agribazar.service.ChatService;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class ChatWebSocketController {

    private final ChatService chatService;

    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/sendMessage")
    public void sendMessage(ChatMessageDto dto) {

    	ChatMessage saved =
                chatService.saveMessage(dto);

        ChatMessageResponseDto response =
                chatService.mapToDto(saved);

        messagingTemplate.convertAndSend(
            "/topic/product-chat/" + dto.getShopProductsId(),
            response
        );
    }
}
