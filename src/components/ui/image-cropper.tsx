"use client";

import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { getCroppedImg } from "@/lib/cropImage";

interface ImageCropperProps {
    imageSrc: string;
    onCropComplete: (croppedFile: File) => void;
    onCancel: () => void;
    open: boolean;
}

export function ImageCropper({ imageSrc, onCropComplete, onCancel, open }: ImageCropperProps) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const onCropChange = (newCrop: { x: number; y: number }) => {
        setCrop(newCrop);
    };

    const onZoomChange = (newZoom: number) => {
        setZoom(newZoom);
    };

    const onCropAreaChange = useCallback(
        (croppedArea: any, croppedAreaPixels: any) => {
            setCroppedAreaPixels(croppedAreaPixels);
        },
        []
    );

    const handleDone = async () => {
        try {
            setIsProcessing(true);
            const croppedFile = await getCroppedImg(imageSrc, croppedAreaPixels);
            onCropComplete(croppedFile);
        } catch (e) {
            console.error("Error cropping image:", e);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={(open) => !open && onCancel()}>
            <DialogContent className="sm:max-w-[600px] bg-slate-900 border-slate-800 text-white">
                <DialogHeader>
                    <DialogTitle>Crop Background Image</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Cropper Area */}
                    <div className="relative w-full h-[400px] bg-slate-950 rounded-lg overflow-hidden">
                        <Cropper
                            image={imageSrc}
                            crop={crop}
                            zoom={zoom}
                            aspect={9 / 16}
                            onCropChange={onCropChange}
                            onZoomChange={onZoomChange}
                            onCropComplete={onCropAreaChange}
                            objectFit="contain"
                        />
                    </div>

                    {/* Zoom Slider */}
                    <div className="space-y-2">
                        <Label htmlFor="zoom" className="text-sm text-slate-400">
                            Zoom: {zoom.toFixed(1)}x
                        </Label>
                        <Slider
                            id="zoom"
                            min={1}
                            max={3}
                            step={0.1}
                            value={[zoom]}
                            onValueChange={(value: number[]) => setZoom(value[0])}
                            className="w-full"
                        />
                    </div>

                    <p className="text-xs text-slate-500">
                        📱 Cropping to phone ratio (9:16) for optimal display
                    </p>
                </div>

                <DialogFooter className="gap-2">
                    <Button
                        variant="outline"
                        onClick={onCancel}
                        disabled={isProcessing}
                        className="border-slate-700 hover:bg-slate-800"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleDone}
                        disabled={isProcessing}
                        className="bg-blue-600 hover:bg-blue-700"
                    >
                        {isProcessing ? "Processing..." : "Done"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
