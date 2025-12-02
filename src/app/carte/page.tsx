import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { MessageCircleHeart } from "lucide-react"
import Image from "next/image"


const page = () => {
    return (
        <div className='max-w-7xl mx-auto px-[4%]'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                <Card>
                    <CardHeader>
                        <AspectRatio ratio={12 / 6}>
                            <Image alt="image" height={500} width={500} className="" src="https://i.pinimg.com/1200x/18/05/a6/1805a6611cd1d88e43c8838774388ad8.jpg" />
                        </AspectRatio>
                    </CardHeader>
                    <CardContent>
                        <CardAction>
                            <Button variant="link"> <MessageCircleHeart /></Button>
                        </CardAction>
                        <CardDescription>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex blanditiis obcaecati a repellendus minima nostrum perspiciatis dolores eius dignissimos delectus suscipit, ipsa at deleniti quibusdam, autem quisquam ipsam aperiam excepturi repudiandae enim iure odit! Possimus perferendis hic odit et at deserunt culpa laborum eveniet debitis!</CardDescription>
                        
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <AspectRatio ratio={12 / 6}>
                            <Image alt="image" height={500} width={500} className="" src="https://i.pinimg.com/1200x/18/05/a6/1805a6611cd1d88e43c8838774388ad8.jpg" />
                        </AspectRatio>
                    </CardHeader>
                    <CardContent>
                        <CardAction>
                            <Button variant="link"> <MessageCircleHeart /></Button>
                        </CardAction>
                        <CardDescription>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex blanditiis obcaecati a repellendus minima nostrum perspiciatis dolores eius dignissimos delectus suscipit, ipsa at deleniti quibusdam, autem quisquam ipsam aperiam excepturi repudiandae enim iure odit! Possimus perferendis hic odit et at deserunt culpa laborum eveniet debitis!</CardDescription>
                        
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <AspectRatio ratio={12 / 6}>
                            <Image alt="image" height={500} width={500} className="" src="https://i.pinimg.com/1200x/18/05/a6/1805a6611cd1d88e43c8838774388ad8.jpg" />
                        </AspectRatio>
                    </CardHeader>
                    <CardContent>
                        <CardAction>
                            <Button variant="link"> <MessageCircleHeart /></Button>
                        </CardAction>
                        <CardDescription>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex blanditiis obcaecati a repellendus minima nostrum perspiciatis dolores eius dignissimos delectus suscipit, ipsa at deleniti quibusdam, autem quisquam ipsam aperiam excepturi repudiandae enim iure odit! Possimus perferendis hic odit et at deserunt culpa laborum eveniet debitis!</CardDescription>
                        
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <AspectRatio ratio={12 / 6}>
                            <Image alt="image" height={500} width={500} className="" src="https://i.pinimg.com/1200x/18/05/a6/1805a6611cd1d88e43c8838774388ad8.jpg" />
                        </AspectRatio>
                    </CardHeader>
                    <CardContent>
                        <CardAction>
                            <Button variant="link"> <MessageCircleHeart /></Button>
                        </CardAction>
                        <CardDescription>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex blanditiis obcaecati a repellendus minima nostrum perspiciatis dolores eius dignissimos delectus suscipit, ipsa at deleniti quibusdam, autem quisquam ipsam aperiam excepturi repudiandae enim iure odit! Possimus perferendis hic odit et at deserunt culpa laborum eveniet debitis!</CardDescription>
                        
                    </CardContent>
                </Card>
            </div>

        </div>
    )
}

export default page