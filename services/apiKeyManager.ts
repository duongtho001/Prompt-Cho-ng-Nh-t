// services/apiKeyManager.ts

class ApiKeyManager {
  private keys: string[] = [];
  public currentIndex: number = 0;
  public totalKeys: number = 0;

  loadKeys(keys: string[]) {
    this.keys = keys.filter(k => k && k.trim() !== '');
    this.currentIndex = 0;
    this.totalKeys = this.keys.length;
    console.log(`${this.totalKeys} API key(s) loaded into the manager.`);
  }

  getCurrentKey(): string {
    if (this.totalKeys === 0) {
      // This specific error message is caught by the service functions
      // to provide a user-friendly error.
      throw new Error("NO_API_KEY_CONFIGURED");
    }
    return this.keys[this.currentIndex];
  }

  /**
   * Rotates to the next available key.
   * @returns {boolean} - True if rotation was successful, false if there are no other keys to rotate to.
   */
  rotateToNextKey(): boolean {
    if (this.totalKeys <= 1) {
      return false; // Cannot rotate if there's only one or zero keys.
    }
    this.currentIndex = (this.currentIndex + 1) % this.totalKeys;
    console.warn(`Quota issue detected. Rotating to next API key (index: ${this.currentIndex}).`);
    return true;
  }
}

export const apiKeyManager = new ApiKeyManager();
