import { NextResponse } from "next/server"

const quotes:unknown[]=[]

export async function POST(req:Request){

const data = await req.json()

quotes.push(data)

return NextResponse.json({success:true})

}

export async function GET(){

return NextResponse.json(quotes)

}