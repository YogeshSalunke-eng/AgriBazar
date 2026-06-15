package agribazar.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import agribazar.dtos.ChatMessageResponseDto;
import agribazar.dtos.UserRequestDTO;
import agribazar.model.ChatMessage;
import agribazar.service.ChatService;
import agribazar.service.UserService;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/chat")
public class ChatRestController {
    private final UserService userService;
    private final ChatService chatService;

    @GetMapping("/{productId}")
    public List<?> getMessages(
            @PathVariable Long productId) {

        return chatService.getMessages(productId);
    }
    
   
    @GetMapping("/me")
	public ResponseEntity<UserRequestDTO> getcurrentUser(){
		return ResponseEntity.ok(userService.getUser());
	}
}
