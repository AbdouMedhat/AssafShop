import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "../ui/button"
import { CartResponse } from "@/interfaces"
import { useRef } from "react"



export default function Checkout({cartId} : {cartId : string}) {

    let  detailsInput = useRef<HTMLInputElement | null>(null)
    let  cityInput = useRef<HTMLInputElement | null>(null)
    let  phoneInput = useRef<HTMLInputElement | null>(null)

async function checkoutSession (){
    
const shippingAddress = {
    details: detailsInput.current?.value ,
    city: cityInput.current?.value ,
    phone: phoneInput.current?.value
}
    
const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000` , {
  method: 'POST' ,
  body: JSON.stringify({shippingAddress}),
  headers : {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Y2MxZDNlYzc2M2U1ODg2NjUzMGNmYSIsIm5hbWUiOiJ5YXNzaW4iLCJyb2xlIjoidXNlciIsImlhdCI6MTc1ODI5NzYzNSwiZXhwIjoxNzY2MDczNjM1fQ.u5buZNC0zkCB8VhUjeigV_At6qLRC3U2FqBj-Anr4VY' ,
    "Content-Type" : "application/json"
  }
})
const data : CartResponse = await response.json()

if (data.status == 'success') {
    location.href = data.session.url
}

 } 


  return <>
  <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="w-full">Proceed To Checkout</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Shipping Address</DialogTitle>
            <DialogDescription>
              Please Add Shipping Address
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="city">City</Label>
              <Input ref={cityInput} id="city" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="details">Details</Label>
              <Input ref={detailsInput} id="details" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="phone">Phone</Label>
              <Input ref={phoneInput} id="phone" />
            </div>
            
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button >Cash</Button>
            <Button onClick={checkoutSession} className="cursor-pointer" >Visa</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  </>
}
