package agribazar.dtos;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ChatMessageResponseDto {

    private Long id;

    private String content;

    private LocalDateTime timestamp;

    private String senderName;
}