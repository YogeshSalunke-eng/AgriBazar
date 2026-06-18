package agribazar.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import java.util.List;

import org.springframework.ai.tool.annotation.Tool;
import agribazar.model.Product;
import agribazar.model.ShopProducts;
import agribazar.model.Shops;
import agribazar.model.User;
import agribazar.repository.ProductRepository;
import agribazar.repository.ShopProductsRepository;
import agribazar.repository.ShopsRepository;
import agribazar.repository.UserRepository;
import agribazar.dtos.ProductComparisonDto;
import agribazar.dtos.ProductListingDetails;
@Component
public class ProductTool {
	
	@Autowired
private ProductRepository productRepository;
	@Autowired
	private ShopProductsRepository shopProductsRepository;
	@Autowired
	private ShopsRepository shopsRepository;
	@Autowired
	private UserRepository userRepository;
	@Tool(description = """
			Returns complete information about a ShopProduct.
			Input: shopProductsId.
			Returns product name, crop name, category,
			description, shop name, shop address,
			price, quantity, ownername, email, owners village name.
			Use this tool whenever the user asks about
			a product, shop, seller, price, stock,
			quantity, category or description.
			""")
	
	public ProductListingDetails getListingDetails(
	        Long shopProductsId) {

	    ShopProducts sp =
	            shopProductsRepository
	                    .findById(shopProductsId)
	                    .orElseThrow();

	    Product product =
	            productRepository
	                    .findById(sp.getProduct().getId())
	                    .orElseThrow();

	    Shops shop =
	            shopsRepository
	                    .findById(sp.getShops().getId())
	                    .orElseThrow();
	    User user=userRepository.findById(shop.getOwner().getId()).orElseThrow();

	    return new ProductListingDetails(
	            product.getCropname(),
	            product.getName(),
	            product.getCategory().toString(),
	            product.getDescription(),
	            shop.getShopName(),
	            shop.getShopAddress(),
	            sp.getPrice(),
	            sp.getQuantity(),
	            user.getEmail(),
	            user.getName(),
	            user.getVillageName()
	    );
	}
	
	@Tool(description = """
			Compare a product across all shops.

			Input: productId

			Returns:
			- shop name
			- shop address
			- price
			- quantity

			Use when user asks:
			- cheapest shop
			- compare prices
			- compare quantity
			- which shop has more stock
			- compare this product across shops
			""")
	public List<ProductComparisonDto> compareProduct(Long productId){
		List<ShopProducts> listing=shopProductsRepository.findByProductId(productId);
        return listing.stream().map(sp->
        new ProductComparisonDto(
        		sp.getShops().getShopName(),
        		sp.getShops().getShopAddress(),
        		sp.getPrice(),
        		sp.getQuantity())).toList();
	}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
}
