import { InsightCardProps } from "@/types/componenets";
import { Card, CardContent } from "@/components/ui/card";

export default function InsightCard({ insight }: InsightCardProps) {
    return (
        <Card className="p-4 bg-blue-50 border border-blue-200">
            <CardContent>
                <h2 className="font-semibold text-lg mb-2">AI 인사이트</h2>
                <p>{insight}</p>
            </CardContent>
        </Card>
    )
}