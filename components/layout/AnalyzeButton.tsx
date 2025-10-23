import { AnalyzeButtonProps } from "@/types/componenets";
import { Button } from "@/components/ui/button";

export default function AnalyzeButton({onAnalyze}: AnalyzeButtonProps) {
    return (
        <Button onClick={onAnalyze} variant="outline">
            분석 시작
        </Button>
    )
}

