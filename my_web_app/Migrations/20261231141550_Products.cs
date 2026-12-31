using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace my_web_app.Migrations;

/// <inheritdoc />
public partial class _20261231141550_Products : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Products",
            columns: table => new
            {
                ProductId = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                ProductName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                ProductDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                ProductPrice = table.Column<double>(type: "float", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Products", x => x.ProductId);
            });

        migrationBuilder.CreateTable(
            name: "ProductVariations",
            columns: table => new
            {
                VariationId = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                ProductId = table.Column<int>(type: "int", nullable: false),
                VariationName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                VariationValue = table.Column<string>(type: "nvarchar(max)", nullable: false),
                ExtraPrice = table.Column<double>(type: "float", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_ProductVariations", x => x.VariationId);
                table.ForeignKey(
                    name: "FK_ProductVariations_Products_ProductId",
                    column: x => x.ProductId,
                    principalTable: "Products",
                    principalColumn: "ProductId",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_ProductVariations_ProductId",
            table: "ProductVariations",
            column: "ProductId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "ProductVariations");

        migrationBuilder.DropTable(
            name: "Products");
    }
}
