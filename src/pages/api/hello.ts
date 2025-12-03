import { NextResponse } from 'next/server';


export default function handler(request, response) {
  // Handle the API request here.

  // Redirect to the URL.
  if(request.method === 'POST' || request.method === 'GET'){
    response.writeHead(301, {
      Location: `http://localhost:5005/ESignStatus`
    }).end();
  }
}