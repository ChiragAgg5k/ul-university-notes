import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;

public class EdgeDetection {
    public static void main(String[] args) throws IOException {
        // Load the input image
        BufferedImage image = ImageIO.read(new File("input_image.jpg"));
        
        // Convert to grayscale
        BufferedImage grayImage = new BufferedImage(image.getWidth(), image.getHeight(), BufferedImage.TYPE_BYTE_GRAY);
        for (int y = 0; y < image.getHeight(); y++) {
            for (int x = 0; x < image.getWidth(); x++) {
                int rgb = image.getRGB(x, y);
                int r = (rgb >> 16) & 0xff;
                int g = (rgb >> 8) & 0xff;
                int b = rgb & 0xff;
                int gray = (r + g + b) / 3;
                int newPixel = (gray << 16) | (gray << 8) | gray;
                grayImage.setRGB(x, y, newPixel);
            }
        }
        
        // Apply the Sobel filter
        BufferedImage edgeImage = applySobelFilter(grayImage);
        
        // Save the output image
        File newFile = new File("output_edge_image.jpg");
        ImageIO.write(edgeImage, "jpg", newFile);

        System.out.println("Done! Image saved to: " + newFile.getAbsolutePath());
    }

    public static BufferedImage applySobelFilter(BufferedImage image) {
        int width = image.getWidth();
        int height = image.getHeight();
        BufferedImage result = new BufferedImage(width, height, BufferedImage.TYPE_BYTE_GRAY);

        // Sobel Kernels for x and y direction
        int[][] sobelX = {
            {-1, 0, 1},
            {-2, 0, 2},
            {-1, 0, 1}
        };
        
        int[][] sobelY = {
            {1, 2, 1},
            {0, 0, 0},
            {-1, -2, -1}
        };
        
        // Apply Sobel operator
        for (int y = 1; y < height - 1; y++) {
            for (int x = 1; x < width - 1; x++) {
                int pixelX = 0;
                int pixelY = 0;

                // Apply the kernels
                for (int ky = -1; ky <= 1; ky++) {
                    for (int kx = -1; kx <= 1; kx++) {
                        int gray = image.getRGB(x + kx, y + ky) & 0xff;
                        pixelX += gray * sobelX[ky + 1][kx + 1];
                        pixelY += gray * sobelY[ky + 1][kx + 1];
                    }
                }

                // Calculate the gradient magnitude
                int magnitude = (int) Math.sqrt(pixelX * pixelX + pixelY * pixelY);
                
                // Clamp the value between 0 and 255
                magnitude = Math.min(255, Math.max(0, magnitude));
                
                // Set the pixel in the result image
                int newPixel = (magnitude << 16) | (magnitude << 8) | magnitude;
                result.setRGB(x, y, newPixel);
            }
        }
        
        return result;
    }
}
