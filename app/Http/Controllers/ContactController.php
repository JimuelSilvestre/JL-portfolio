<?php

namespace App\Http\Controllers;

use App\Mail\PortfolioContactMail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function send(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:255'],
            'subject' => ['required', 'string', 'max:150'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        Mail::to(config('mail.from.address'))->send(
            new PortfolioContactMail(
                name: $validated['name'],
                email: $validated['email'],
                subjectLine: $validated['subject'],
                messageBody: $validated['message'],
            )
        );

        return back()->with(
            'success',
            'Your message has been sent successfully. Thank you for reaching out!'
        );
    }
}
