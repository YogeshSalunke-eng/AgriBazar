package agribazar.service;

import java.util.List;
import agribazar.dtos.ChatMessageResponseDto;
import agribazar.dtos.ChatMessageDto;
import agribazar.model.ChatMessage;

public interface ChatService {
	ChatMessageResponseDto mapToDto(ChatMessage msg);
	List<ChatMessageResponseDto> getMessages(Long productId);
	ChatMessage saveMessage(ChatMessageDto dto);

}
