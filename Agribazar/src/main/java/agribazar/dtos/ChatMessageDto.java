package agribazar.dtos;

import jakarta.persistence.Entity;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class ChatMessageDto {

    private Long senderId;
    private String senderEmail;
    private Long shopProductsId;

    private String content;
}