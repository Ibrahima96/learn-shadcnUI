
import { Recipe } from '@/types/Types'
import recipes from '../db'
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'




export default function Home() {

  return (
    <main>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-8'>
        {
          recipes.map((recipe: Recipe) => (
            <Card key={recipe.id} className='flex flex-col justify-between'>
              <CardHeader className='flex flex-row items-center gap-4'>
                {/* avatar */}
                <Avatar>
                  <AvatarImage src={`/img/${recipe.image}`} alt='recipie image' />
                  <AvatarFallback>{recipe.title.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>{recipe.title}</CardTitle>
                  <CardDescription>{recipe.time} min to cook.</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p>{recipe.description}</p>
              </CardContent>
              <CardFooter className='flex justify-between'>
                <Button variant="outline">View recipe</Button>
                {recipe.vegan && <Badge className='bg-blue-400'>vegan !</Badge>}
              </CardFooter>
            </Card>
          ))
        }
      </div>
    </main>
  )
}
