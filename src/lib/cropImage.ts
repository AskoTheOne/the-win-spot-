/**
 * Creates a cropped image from a source image and crop area
 * @param imageSrc - Source image URL or data URL
 * @param pixelCrop - Crop area with x, y, width, height in pixels
 * @returns Promise that resolves to a File object of the cropped image
 */
export async function getCroppedImg(
    imageSrc: string,
    pixelCrop: { x: number; y: number; width: number; height: number }
): Promise<File> {
    const image = await createImage(imageSrc);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
        throw new Error('Failed to get canvas context');
    }

    // Set canvas size to match crop area
    canvas.width = pixelCrop.width;
    canvas.height = pixelCrop.height;

    // Draw the cropped image
    ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
    );

    // Convert canvas to blob
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
            if (!blob) {
                reject(new Error('Canvas is empty'));
                return;
            }

            // Convert blob to File
            const file = new File([blob], 'cropped-background.jpg', {
                type: 'image/jpeg',
                lastModified: Date.now(),
            });

            resolve(file);
        }, 'image/jpeg', 0.95);
    });
}

/**
 * Helper function to create an image element from a source
 */
function createImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.addEventListener('load', () => resolve(image));
        image.addEventListener('error', (error) => reject(error));
        image.setAttribute('crossOrigin', 'anonymous'); // Needed to avoid CORS issues
        image.src = url;
    });
}
