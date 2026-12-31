using my_web_app.Models;
namespace my_web_app.Dto
{
    public class ProductDto
    {
        public string ProductName { get; set; } = null!;

        public string ProductDescription { get; set; } = null!;

        public double ProductPrice { get; set; }

        public List<ProductVariationDto> ProductsVariations { get; set; } = new();
    }

    public class ProductVariationDto
    {
        public string VariationName { get; set; } = null!;

        public string VariationValue { get; set; } = null!;

        public double ExtraPrice { get; set; }
    }
}
