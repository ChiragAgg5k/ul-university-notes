import java.awt.image.BufferedImage;
import java.io.File;
import javax.imageio.ImageIO;

public class SerialImageProcessing {

    public static void main(String[] args) throws Exception {
        // Load image from file (might take some time)
        BufferedImage image = ImageIO.read(new File("image.jpg"));
        int width = image.getWidth();
        int height = image.getHeight();
        BufferedImage outputImage = new BufferedImage(width, height, BufferedImage.TYPE_BYTE_GRAY);

        // Start time
        long startTime = System.currentTimeMillis();

        // Serial grayscale conversion
        for (int y = 0; y < height; y++) {
            for (int x = 0; x < width; x++) {
                int rgb = image.getRGB(x, y);
                int gray = (int)(0.2989 * ((rgb >> 16) & 0xFF) + 
                                 0.5870 * ((rgb >> 8) & 0xFF) + 
                                 0.1140 * (rgb & 0xFF));
                int newPixel = (gray << 16) | (gray << 8) | gray;
                outputImage.setRGB(x, y, newPixel);
            }
        }

        // End time
        long endTime = System.currentTimeMillis();
        System.out.println("Serial Processing Time: " + (endTime - startTime) + " ms");

        // Save the grayscale image
        ImageIO.write(outputImage, "jpg", new File("output_serial_grayscale.jpg"));
    }
}
