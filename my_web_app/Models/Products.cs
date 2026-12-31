using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace mywebapp.Models
{
    public class Products
    {
        [Key]
        public int ProductId { get; set; }

        public string ProductName { get; set; } = null!;

        public string ProductDescription { get; set; } = null!;

        public double ProductPrice { get; set; }

        public List<ProductsVariations> ProductsVariations { get; set; } = new();
    }

    public class ProductsVariations
    {
        [Key]
        public int VariationId { get; set; }

        public int ProductId { get; set; }

        public string VariationName { get; set; } = null!;

        public string VariationValue { get; set; } = null!;

        public double ExtraPrice { get; set; }

        [ForeignKey("ProductId")]
        public Products Products { get; set; } = null!;
    }
}