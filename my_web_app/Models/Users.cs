using System.ComponentModel.DataAnnotations;

namespace my_web_app.Models
{
    public class Users
    {
        [Key]
        public int Id { get; set; }
        public string Username { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Password { get; set; } = null!;

    }
}
