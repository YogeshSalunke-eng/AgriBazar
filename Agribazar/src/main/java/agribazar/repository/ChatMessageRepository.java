package agribazar.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import agribazar.model.ChatMessage;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long>{
    List<ChatMessage> findByChatIdOrderByTimestampAsc(Long chatId);

}
