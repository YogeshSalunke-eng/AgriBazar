package agribazar.controller;
import reactor.core.publisher.Flux;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.MediaType;
import agribazar.config.ToolCalling;
@RestController
public class AiChatController {
private ChatClient chatClient;

	public AiChatController(ChatClient.Builder builder) {
	this.chatClient = builder.build();
}

@GetMapping("/aichat")
public String chat(@RequestParam String message) {
 String response= chatClient
			.prompt()
     		.tools(new ToolCalling())
			.user(message)
			.call()
			.content();
 System.out.println(response);
 return response;
}

}
