import { ChatSection } from "@/components/chat-section";
import { Card } from "@/components/ui/card";

export default function ChatPage() {
    return (
        <>
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">AI Assistant</h1>
            </div>
            <div
                className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm"
            >
                <Card className="w-full h-full flex flex-col bg-card">
                    <ChatSection />
                </Card>
            </div>
        </>
    )
}
