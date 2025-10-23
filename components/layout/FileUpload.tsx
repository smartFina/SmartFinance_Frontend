import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileUploadProps } from "@/types/componenets";


export default function FileUpload({onUpload}: FileUploadProps) {
    const [file, setFile] = useState<File | null>(null);
    
    const handleUpload = () => {
        if(!file) return alert("CSV 파일을 선택하세요!");
        onUpload(file);
    }

    return (
        <div className="flex items-center justify-center gap-4">
            <input 
                type="file"
                accept=".csv"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="border rounded-lg p-2 bg-white"
            />
            <Button onClick={handleUpload}>업로드</Button>
        </div>
    )
}