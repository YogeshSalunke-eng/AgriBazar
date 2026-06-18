package agribazar.dtos;

import agribazar.model.Shops;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter

public class ShopProductsDTO {
private Long productId;
private Long id;
private Long shopId;
private String price;
private int quantity;
private ProductDTO product;
private String shopname;

}
