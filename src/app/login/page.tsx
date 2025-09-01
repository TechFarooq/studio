import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
       <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Shield className="w-12 h-12 text-primary"/>
            </div>
            <CardTitle className="text-2xl">CrowdVision AI</CardTitle>
            <CardDescription>Enter your credentials to access the operator dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
            <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="operator@example.com" defaultValue="operator@example.com" required />
            </div>
            <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" defaultValue="Operator@123" required />
            </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" asChild>
                <Link href="/">Login</Link>
            </Button>
            <div className="text-sm">
                <Link href="#" className="underline">
                    Forgot your password?
                </Link>
            </div>
        </CardFooter>
        </Card>
    </div>
  )
}
