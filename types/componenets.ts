export interface FileUploadProps {
    onUpload: (file: File) => void;
}

export interface AnalyzeButtonProps {
    onAnalyze: () => void;
}

export interface InsightCardProps {
    insight: string;
}