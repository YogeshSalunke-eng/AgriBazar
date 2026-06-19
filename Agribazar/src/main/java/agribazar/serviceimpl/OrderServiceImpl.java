package agribazar.serviceimpl;
import agribazar.model.Order;
import agribazar.model.OrderItem;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;
import agribazar.model.Cart;
import agribazar.model.CartItem;
import agribazar.dtos.OrderItemDTO;
import agribazar.dtos.OrderResponseDTO;
import agribazar.model.OrderStatus;
import agribazar.model.Shops;
import agribazar.model.User;
import agribazar.service.OrderService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import agribazar.repository.OrderItemRepository;
import agribazar.repository.OrderRepository;
import agribazar.repository.UserRepository;
import agribazar.repository.CartItemRepository;
import agribazar.repository.CartRepository;
import agribazar.dtos.OrderResponseDTO;
@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {
	private final OrderRepository orderRepo;
    private final OrderItemRepository orderItemRepo;
    private final CartRepository cartRepo;
    private final CartItemRepository cartItemRepo;
    private final UserRepository userRepo;
	@Override
	@Transactional
	public void placeOrder(Long userId) {
		User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepo.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        List<CartItem> cartItems = cart.getItems();

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }
        Shops shop=cartItems.get(0).getShopProducts().getShops();
        int totalAmount=0;
        Order order=new Order(); 
        order.setCustomer(user);
        order.setOrderTime(LocalDateTime.now());
        order.setShop(shop);
        order.setStatus(OrderStatus.PLACED);
        for(CartItem item:cartItems)
        {
        	String priceStr =item.getShopProducts().getPrice();
        	double pricePerUnit = Double.parseDouble(
        	        priceStr.substring(1, priceStr.indexOf(" "))
        	);
        	int price = (int)(pricePerUnit*item.getQuantity());
        	totalAmount=totalAmount+price;
        }
        order.setTotalAmount(totalAmount);
        orderRepo.save(order);
        
        for(CartItem item:cartItems) {
        	OrderItem orderItem=new OrderItem();   
         orderItem.setOrder(order);
         orderItem.setPrice(item.getShopProducts().getPrice());
         orderItem.setQuantity(item.getQuantity());
         orderItem.setShopProducts(item.getShopProducts());
         orderItemRepo.save(orderItem);

        }
        cartItemRepo.deleteAllByCartId(cart.getId());
	}

	@Override
	public List<OrderResponseDTO> getMyOrders(Long userId) {
	List<Order> orders= orderRepo.findByCustomerId(userId);
	return orders.stream().map(order->{
OrderResponseDTO dto=new  OrderResponseDTO();
			dto.setShopName(
                    order.getShop().getShopName());

            dto.setStatus(
                    order.getStatus());
                  dto.setOrderTime(order.getOrderTime());
            
                  List<OrderItemDTO> items =
                		  orderItemRepo.findByOrderId(order.getId())
                          .stream()
                          .map(item -> {

                              OrderItemDTO itemDto =
                                      new OrderItemDTO();

                              itemDto.setProductName(
                                      item.getShopProducts()
                                          .getProduct()
                                          .getName());

                              itemDto.setImageUrl(
                                      item.getShopProducts()
                                          .getProduct()
                                          .getImageUrl());

                              itemDto.setQuantity(
                                      item.getQuantity());

                              itemDto.setPrice(
                                      item.getPrice());

                              return itemDto;
                          })
                          .toList();

                  dto.setItems(items);
                  
    return dto;        
	})
.toList();
           
	}

	@Override
	public List<OrderResponseDTO> getShopOrders(Long shopId) {
		List<Order> orders=orderRepo.findByShopId(shopId);
		return orders.stream().map(order->{
				OrderResponseDTO dto=new OrderResponseDTO();
				dto.setId(order.getId());
				dto.setCustomerName(order.getCustomer().getName());
				dto.setCustomerEmail(
                        order.getCustomer().getEmail());
                dto.setVillageName(order.getCustomer().getVillageName());
                dto.setStatus(order.getStatus());                        	
				dto.setTotalAmount(
                        order.getTotalAmount());
                dto.setOrderTime(order.getOrderTime());
                
                List<OrderItemDTO> itemDTOs= orderItemRepo.findByOrderId(order.getId())
                        .stream()
                		.map(item->{
                		OrderItemDTO itemDTO =new OrderItemDTO();     
                		itemDTO.setProductName(item.getShopProducts().getProduct().getName());
                		itemDTO.setImageUrl(
                                item.getShopProducts()
                                        .getProduct()
                                        .getImageUrl());

                        itemDTO.setQuantity(
                                item.getQuantity());
                	    return itemDTO;
                		}).toList();
                    dto.setItems(itemDTOs)		;
                return dto;		     })
				.toList();
	}

	@Override
	public void updateOrderStatus(Long orderId, OrderStatus status) {
		// TODO Auto-generated method stub
		Order order=orderRepo.findById(orderId).orElseThrow();
		order.setStatus(status);
		orderRepo.save(order);
		
	}

}
