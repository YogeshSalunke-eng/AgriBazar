package agribazar.controller; 
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import agribazar.config.ProductTool;
import agribazar.dtos.AichatRequest;
import agribazar.model.ShopProducts;
import agribazar.repository.ShopProductsRepository;
@RestController 
public class AiChatController {

    private final ShopProductsRepository shopProductsRepository; 
	private final ChatClient chatClient; 
	private final ProductTool productTool;
	public AiChatController(ChatClient.Builder builder,
			ProductTool productTool,
			ShopProductsRepository shopProductsRepository) 
	{ this.chatClient = builder.build();
	  this.productTool=productTool;
	  this.shopProductsRepository = shopProductsRepository;
	} 
	
	@PostMapping("/aichat") 
	public String chat(@RequestBody AichatRequest request) {
		ShopProducts current =
	            shopProductsRepository
	                    .findById(request.shopProductId())
	                    .orElseThrow();

	    Long productId =
	            current.getProduct().getId();
		String context="""
				Current shopProduct Id:%d
				current product Id: %d
				"""
		.formatted(request.shopProductId(),
				productId);
		String response= chatClient 
				.prompt() 	
				.system("""
                        You are AgriBazar AI.
                       Context:
%s

                        Rules:
                        1. If the user says:
                           - "this product"
                           - "the product"
                           - "this item"
                           - "tell me about this product"

                           then use the current ShopProduct ID.

                        2. If the user asks:
                           - product details
                           - product description
                           - crop information
                           - shop information
                           - seller information
                           - price
                           - quantity

                           call the getListingDetails tool with the current ShopProduct ID.

                        3.If the user asks:
- compare prices
- cheapest shop
- compare quantity
- highest stock
- which shop has more quantity

use compareProduct with the Current Product ID.
                        4. Always use tool results as the source of truth.

                        """.formatted(context))
				.tools(productTool)
				.user(request.messsage()) 
				.call() 
				.content(); 
		return response;
		}
	}