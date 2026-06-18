package agribazar.dtos;


public record ProductComparisonDto(
        String shopName,
        String shopAddress,
        String price,
        Integer quantity
) {}