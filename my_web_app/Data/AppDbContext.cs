using Microsoft.EntityFrameworkCore;
using my_web_app.Models;
using mywebapp.Models;

namespace my_web_app.Data
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {
        public DbSet<Users> Users { get; set; }
        public DbSet<Products> Products { get; set; }

        public DbSet<ProductsVariations> ProductVariations { get; set; }

    }
}
