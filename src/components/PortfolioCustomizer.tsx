import { useState, useEffect } from "react";
import {
  Upload,
  X,
  Film,
  Image as ImageIcon,
  RotateCcw,
  AlertCircle,
  Sparkles,
} from "lucide-react";

const DB_NAME = "portfolio-media-db";
const DB_VERSION = 1;
const STORE_NAME = "media";

let dbPromise: Promise<IDBDatabase> | null = null;

function initDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      dbPromise = null;
      reject(
        new Error("IndexedDB is not supported in this environment")
      );
      return;
    }

    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => {
        dbPromise = null;
        reject(
          request.error ||
            new Error("Failed to open IndexedDB")
        );
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onupgradeneeded = () => {
        const db = request.result;

        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
    } catch (e) {
      dbPromise = null;
      reject(e);
    }
  });

  return dbPromise;
}

export async function getMediaBlob(
  key: string
): Promise<Blob | null> {
  try {
    const db = await initDb();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(
        STORE_NAME,
        "readonly"
      );

      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(key);

      request.onsuccess = () =>
        resolve(request.result || null);

      request.onerror = () =>
        reject(
          request.error ||
            new Error("getMediaBlob request error")
        );

      transaction.onabort = () =>
        reject(
          new Error("getMediaBlob transaction aborted")
        );

      transaction.onerror = () =>
        reject(
          transaction.error ||
            new Error("getMediaBlob transaction error")
        );
    });
  } catch (error) {
    console.error(
      "IndexedDB getMediaBlob failed:",
      error
    );

    dbPromise = null;
    return null;
  }
}

export async function saveMediaBlob(
  key: string,
  blob: Blob
): Promise<void> {
  try {
    const db = await initDb();

    return new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(
        STORE_NAME,
        "readwrite"
      );

      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(blob, key);

      request.onsuccess = () => resolve();

      request.onerror = () =>
        reject(
          request.error ||
            new Error("saveMediaBlob request error")
        );

      transaction.onabort = () =>
        reject(
          new Error("saveMediaBlob transaction aborted")
        );

      transaction.onerror = () =>
        reject(
          transaction.error ||
            new Error("saveMediaBlob transaction error")
        );
    });
  } catch (error) {
    console.error(
      "IndexedDB saveMediaBlob failed:",
      error
    );

    dbPromise = null;
  }
}

export async function clearMediaBlob(
  key: string
): Promise<void> {
  try {
    const db = await initDb();

    return new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(
        STORE_NAME,
        "readwrite"
      );

      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(key);

      request.onsuccess = () => resolve();

      request.onerror = () =>
        reject(
          request.error ||
            new Error("clearMediaBlob request error")
        );

      transaction.onabort = () =>
        reject(
          new Error(
            "clearMediaBlob transaction aborted"
          )
        );

      transaction.onerror = () =>
        reject(
          transaction.error ||
            new Error(
              "clearMediaBlob transaction error"
            )
        );
    });
  } catch (error) {
    console.error(
      "IndexedDB clearMediaBlob failed:",
      error
    );

    dbPromise = null;
  }
}

interface PortfolioCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
  onMediaChanged: () => void;
}

export default function PortfolioCustomizer({
  isOpen,
  onClose,
  onMediaChanged,
}: PortfolioCustomizerProps) {
  const [videoFile, setVideoFile] =
    useState<File | null>(null);

  const [imageFile, setImageFile] =
    useState<File | null>(null);

  const [videoPreview, setVideoPreview] =
    useState<string | null>(null);

  const [imagePreview, setImagePreview] =
    useState<string | null>(null);

  const [errorMsg, setErrorMsg] =
    useState<string | null>(null);

  const [isSavingVideo, setIsSavingVideo] =
    useState(false);

  const [isSavingImage, setIsSavingImage] =
    useState(false);

  const [hasCustomVideo, setHasCustomVideo] =
    useState(false);

  const [hasCustomImage, setHasCustomImage] =
    useState(false);

  useEffect(() => {
    if (isOpen) {
      checkExistingMedia();
    }
  }, [isOpen]);

  const checkExistingMedia = async () => {
    const vBlob = await getMediaBlob(
      "background-video"
    );

    const iBlob = await getMediaBlob(
      "profile-picture"
    );

    setHasCustomVideo(!!vBlob);
    setHasCustomImage(!!iBlob);

    if (vBlob) {
      setVideoPreview(
        URL.createObjectURL(vBlob)
      );
    } else {
      setVideoPreview(null);
    }

    if (iBlob) {
      setImagePreview(
        URL.createObjectURL(iBlob)
      );
    } else {
      setImagePreview(null);
    }
  };

  useEffect(() => {
    return () => {
      if (videoPreview) {
        URL.revokeObjectURL(videoPreview);
      }

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [videoPreview, imagePreview]);

  const handleVideoUpload = async (
    file: File
  ) => {
    setErrorMsg(null);

    if (!file.type.startsWith("video/")) {
      setErrorMsg(
        "Please upload a valid video file (MP4, WebM, etc.)."
      );
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setErrorMsg(
        "Video file is too large. Max limit is 50MB for fluid portfolio rendering."
      );
      return;
    }

    setIsSavingVideo(true);

    try {
      setVideoFile(file);

      const objectUrl =
        URL.createObjectURL(file);

      setVideoPreview(objectUrl);

      await saveMediaBlob(
        "background-video",
        file
      );

      setHasCustomVideo(true);
      onMediaChanged();
    } catch (e: any) {
      setErrorMsg(
        "Failed to store background video: " +
          e.message
      );
    } finally {
      setIsSavingVideo(false);
    }
  };

  const handleImageUpload = async (
    file: File
  ) => {
    setErrorMsg(null);

    if (!file.type.startsWith("image/")) {
      setErrorMsg(
        "Please upload a valid image file (PNG, JPG, etc.)."
      );
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg(
        "Image file is too large. Max limit is 10MB."
      );
      return;
    }

    setIsSavingImage(true);

    try {
      setImageFile(file);

      const objectUrl =
        URL.createObjectURL(file);

      setImagePreview(objectUrl);

      await saveMediaBlob(
        "profile-picture",
        file
      );

      setHasCustomImage(true);
      onMediaChanged();
    } catch (e: any) {
      setErrorMsg(
        "Failed to store profile photo: " +
          e.message
      );
    } finally {
      setIsSavingImage(false);
    }
  };

  const resetVideo = async () => {
    await clearMediaBlob(
      "background-video"
    );

    setVideoFile(null);

    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
    }

    setVideoPreview(null);
    setHasCustomVideo(false);

    onMediaChanged();
  };

  const resetImage = async () => {
    await clearMediaBlob(
      "profile-picture"
    );

    setImageFile(null);

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImagePreview(null);
    setHasCustomImage(false);

    onMediaChanged();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-110 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-[#131313]/90 border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden shadow-[0_0_50px_rgba(220,20,60,0.2)] glass-card max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10" />

        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl -z-10" />

        <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-primary" />

            <div>
              <h3 className="font-display text-lg font-bold uppercase text-white tracking-tight">
                Portfolio Media Center
              </h3>

              <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">
                Customize Joshua's Portfolio Assets
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-on-surface-variant hover:text-white hover:bg-white/5 rounded-lg transition-all cursor-pointer"
            aria-label="Close Customizer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 border border-red-500/20 bg-red-500/5 text-red-400 text-xs rounded-xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />

            <p className="leading-relaxed font-sans">
              {errorMsg}
            </p>
          </div>
        )}

        <div className="space-y-8">
          {/* 1. HERO BACKGROUND VIDEO UPLOADER */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-display text-sm font-bold uppercase text-white flex items-center gap-2">
                <Film className="w-4 h-4 text-primary" />
                Hero Background Video
              </h4>

              {hasCustomVideo && (
                <button
                  onClick={resetVideo}
                  className="font-mono text-[9px] text-primary hover:text-white uppercase tracking-widest flex items-center gap-1 bg-primary/10 hover:bg-primary/20 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  Revert to Default
                </button>
              )}
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed">
              Upload a premium MP4/WebM video of yourself to serve as the background behind the name banner.
            </p>

            {videoPreview ? (
              <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-[#0a0a0a]">
                <video
                  src={videoPreview}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover grayscale brightness-50"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex items-end p-4">
                  <div className="w-full flex justify-between items-center">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-white bg-black/60 px-2 py-1 rounded">
                      {videoFile
                        ? `Custom Video: ${videoFile.name}`
                        : "Active Custom Background"}
                    </span>

                    <button
                      onClick={resetVideo}
                      className="p-1.5 bg-red-500/20 hover:bg-red-500 text-white rounded-lg transition-colors cursor-pointer"
                      title="Delete custom video"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="border border-dashed border-white/10 hover:border-primary/50 transition-colors rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer bg-white/1"
                onDragOver={(e) =>
                  e.preventDefault()
                }
                onDrop={async (e) => {
                  e.preventDefault();

                  if (e.dataTransfer.files?.[0]) {
                    await handleVideoUpload(
                      e.dataTransfer.files[0]
                    );
                  }
                }}
                onClick={() =>
                  document
                    .getElementById(
                      "video-file-input"
                    )
                    ?.click()
                }
              >
                <Upload className="w-8 h-8 text-on-surface-variant mb-3 animate-pulse" />

                <span className="text-xs text-white font-bold uppercase tracking-wider">
                  Drag & Drop Background Video
                </span>

                <span className="text-[10px] text-on-surface-variant/70 mt-1 uppercase tracking-widest font-mono">
                  Or click to browse files (MP4, WebM • Max 50MB)
                </span>

                <input
                  type="file"
                  id="video-file-input"
                  accept="video/*"
                  className="hidden"
                  onChange={async (e) => {
                    if (e.target.files?.[0]) {
                      await handleVideoUpload(
                        e.target.files[0]
                      );
                    }
                  }}
                />
              </div>
            )}
          </div>

          {/* 2. PORTRAIT PROFILE PICTURE UPLOADER */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-display text-sm font-bold uppercase text-white flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-secondary" />
                Profile Photo
              </h4>

              {hasCustomImage && (
                <button
                  onClick={resetImage}
                  className="font-mono text-[9px] text-secondary hover:text-white uppercase tracking-widest flex items-center gap-1 bg-secondary/10 hover:bg-secondary/20 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  Revert to Default
                </button>
              )}
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed">
              Upload your high-quality professional portrait to replace the profile image in the "About Manifest" section.
            </p>

            {imagePreview ? (
              <div className="relative w-48 h-60 mx-auto rounded-xl overflow-hidden border border-white/10 bg-[#0a0a0a]">
                <img
                  src={imagePreview}
                  alt="Profile picture preview"
                  className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-300"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex items-end p-3">
                  <div className="w-full flex justify-between items-center">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-white bg-black/60 px-1.5 py-0.5 rounded">
                      Custom Portrait
                    </span>

                    <button
                      onClick={resetImage}
                      className="p-1.5 bg-red-500/20 hover:bg-red-500 text-white rounded-lg transition-colors cursor-pointer"
                      title="Delete custom portrait"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="border border-dashed border-white/10 hover:border-secondary/50 transition-colors rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer bg-white/1"
                onDragOver={(e) =>
                  e.preventDefault()
                }
                onDrop={async (e) => {
                  e.preventDefault();

                  if (e.dataTransfer.files?.[0]) {
                    await handleImageUpload(
                      e.dataTransfer.files[0]
                    );
                  }
                }}
                onClick={() =>
                  document
                    .getElementById(
                      "image-file-input"
                    )
                    ?.click()
                }
              >
                <Upload className="w-8 h-8 text-on-surface-variant mb-3 animate-pulse" />

                <span className="text-xs text-white font-bold uppercase tracking-wider">
                  Drag & Drop Profile Picture
                </span>

                <span className="text-[10px] text-on-surface-variant/70 mt-1 uppercase tracking-widest font-mono">
                  Or click to browse files (PNG, JPG, WebP • Max 10MB)
                </span>

                <input
                  type="file"
                  id="image-file-input"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    if (e.target.files?.[0]) {
                      await handleImageUpload(
                        e.target.files[0]
                      );
                    }
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Info block */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="font-mono text-[10px] text-on-surface-variant/50 uppercase tracking-widest leading-relaxed">
            All files are stored securely inside your browser's local IndexedDB container. No data is sent to external servers.
          </p>

          <button
            onClick={onClose}
            className="mt-4 px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-lg font-mono text-[10px] uppercase tracking-widest transition-all cursor-pointer"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
}