package agribazar.dtos;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderItemDTO {
	private String productName;

    private String imageUrl;

    private Integer quantity;

    private String price;
}
