using Microsoft.EntityFrameworkCore;
using my_web_app.Data;
using my_web_app.Models;
using Microsoft.AspNetCore.Mvc;
using my_web_app.Dto;

namespace my_web_app.Controllers
{
    public class AuthController : Controller
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        public IActionResult Login()
        {
            return View();
        }

        public IActionResult Register()
        {
            return View();
        }

        public async Task<IActionResult> CreateUser(UserDto userDto)
        {
            if (userDto == null || string.IsNullOrEmpty(userDto.Username) || string.IsNullOrEmpty(userDto.Email) || string.IsNullOrEmpty(userDto.Password))
            {
                ViewBag.ErrorMessage = "Kindly Fill All The Details";
                return View("Register");
            }

            var existingUser = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == userDto.Email);

            if (existingUser == null)
            {
                var user = new Users
                {
                    Username = userDto.Username,
                    Email = userDto.Email,
                    Password = userDto.Password
                };

                _context.Users.Add(user);
                await _context.SaveChangesAsync();
            }
            else
            {
                ViewBag.ErrorMessage = "User with this email already exists.";
                return View("Register");
            }
            TempData["SuccessMessage"] = "User Created SuccessFully Please Login";
            return RedirectToAction("Login");
        }

        public async Task<IActionResult> LoginUser(UserDto userDto)
        {
            if (userDto == null || string.IsNullOrEmpty(userDto.Email) || string.IsNullOrEmpty(userDto.Password))
            {
                ViewBag.ErrorMessage = "Kindly Fill All The Details";
                return View("Login");
            }

            var IsUserExist = await _context.Users.FirstOrDefaultAsync(x => x.Email == userDto.Email);
            if (IsUserExist == null)
            {
                ViewBag.ErrorMessage = "User With This Email Doesn't Exist";
                return View("Login");
            }
            else
            {
                if (IsUserExist.Password == userDto.Password)
                {
                    return RedirectToAction("index", "Dashboard");
                }
                else
                {
                    ViewBag.ErrorMessage = "InCorrect Password";
                    return View("Login");
                }
            }
        }


        private string GenerateJwtToken(UserDto dto)
        {
            var tokenHandler = new System.IdentityModel.Tokens.Jwt.JwtSecurityTokenHandler();
            var key = System.Text.Encoding.UTF8.GetBytes("e6caef30483ffcc3da118f92be0b6ec44568b6e3fb60110ba35b036aa74fbba6");
            var tokenDescriptor = new Microsoft.IdentityModel.Tokens.SecurityTokenDescriptor
            {
                Subject = new System.Security.Claims.ClaimsIdentity(new[]
                {
                    new System.Security.Claims.Claim(System.Security.Claims.ClaimTypes.Name, dto.Username),
                    new System.Security.Claims.Claim(System.Security.Claims.ClaimTypes.Email, dto.Email)
                }),
                Expires = DateTime.UtcNow.AddHours(1),
                SigningCredentials = new Microsoft.IdentityModel.Tokens.SigningCredentials(
                    new Microsoft.IdentityModel.Tokens.SymmetricSecurityKey(key),
                    Microsoft.IdentityModel.Tokens.SecurityAlgorithms.HmacSha256Signature)
            };
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }
    }
}