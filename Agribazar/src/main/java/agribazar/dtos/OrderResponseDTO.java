package agribazar.dtos;

import java.time.LocalDateTime;

import agribazar.model.OrderStatus;
import lombok.Getter;
import lombok.Setter;
import java.util.List;
@Getter
@Setter
public class OrderResponseDTO {
private OrderStatus status;
private String shopName;
private Long id;
private String customerName;
private Integer totalAmount;
private LocalDateTime orderTime;
private String customerEmail;
private List<OrderItemDTO> items;
private String villageName;
}
