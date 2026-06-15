package agribazar.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import agribazar.dtos.ShopsDTO;
import agribazar.exception.ResourceNotFoundException;
import agribazar.model.Shops;
import agribazar.repository.ShopsRepository;
import agribazar.service.ShopsService;
@Service
public class ShopsServiceImpl implements ShopsService{
   @Autowired	
   private ShopsRepository repository;
	@Override
	public ShopsDTO getshop(String email) {
	Shops shop = repository.findByOwnerEmail(email).orElseThrow(()-> new ResourceNotFoundException("user not found"));
	ShopsDTO dto=new ShopsDTO();
	dto.setId(shop.getId());
	dto.setShopName(shop.getShopName());
	dto.setShopAddress(shop.getShopAddress());
		return dto;
	}

}
