package agribazar.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import agribazar.dtos.ShopsDTO;
import agribazar.service.ShopsService;

@RestController
@RequestMapping("/shops")
public class ShopsController {
@Autowired
	private ShopsService service;
@GetMapping("/getshop/{email}")
public ShopsDTO getshops(@PathVariable String email) {
	return service.getshop(email);
}

}
