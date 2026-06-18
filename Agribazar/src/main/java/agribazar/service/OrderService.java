package agribazar.service;
import agribazar.dtos.OrderResponseDTO;
import java.util.List;
import agribazar.model.OrderStatus;
public interface OrderService {
	void placeOrder(Long userId);

    List<OrderResponseDTO> getMyOrders(Long userId);

    List<OrderResponseDTO> getShopOrders(Long shopId);

    void updateOrderStatus(Long orderId,
                           OrderStatus status);
}
