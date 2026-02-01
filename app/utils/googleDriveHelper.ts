/**
 * Converts a Google Drive sharing URL to a direct image URL
 * @param shareUrl - The Google Drive sharing URL (e.g., https://drive.google.com/file/d/FILE_ID/view?usp=sharing)
 * @returns Direct image URL that can be used in img tags
 */
export function convertGoogleDriveUrl(shareUrl: string): string {
    // Extract file ID from various Google Drive URL formats
    const fileIdMatch = shareUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);

    if (!fileIdMatch) {
        console.warn('Invalid Google Drive URL format:', shareUrl);
        return shareUrl; // Return original URL if format is unrecognized
    }

    const fileId = fileIdMatch[1];

    // Convert to direct download URL
    return `https://drive.google.com/uc?export=view&id=${fileId}`;
}

/**
 * Checks if a URL is a Google Drive sharing URL
 */
export function isGoogleDriveUrl(url: string): boolean {
    return url.includes('drive.google.com') && url.includes('/d/');
}
