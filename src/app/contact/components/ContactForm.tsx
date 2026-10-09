/* eslint-disable @typescript-eslint/no-unused-vars */
'use client'

import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { toast } from '@/hooks/use-toast'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

// Define the form validation schema
const formSchema = z.object({
  name: z.string()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(50, { message: "Name must not exceed 50 characters" }),
  email: z.string()
    .email({ message: "Please enter a valid email address" }),
  phone: z.string()
    .regex(/^(\+?\d{1,4}[\s-])?(?!0+\s+,?$)\d{10}$/, { 
      message: "Please enter a valid phone number" 
    })
    .optional()
    .or(z.literal('')),
  inquiry: z.enum([
    "membership",
    "program",
    "sponsorship",
    "mentorship",
    "general",
    "partner",
    "volunteer"
  ], {
    required_error: "Please select an inquiry type",
  }),
  message: z.string()
    .min(10, { message: "Message must be at least 10 characters" })
    .max(250, { message: "Message must not exceed 250 characters" }),
})

type FormData = z.infer<typeof formSchema>

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [count, setCount] = useState(0);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  })

  const handleSubmit = async (data: FormData) => {
    if (count >= 1) {
      toast({
        title: 'Form Already Submitted',
        description: 'You have already submitted the form. Please wait for a response.',
        style: {
          border: '1px solid #ffc107',
          background: '#fff3cd',
          
        }
      })
      return;
    }

    setIsSubmitted(true);
    toast({
      title: 'Submitting Form',
      description: 'Please wait while we submit your form.',
      style: {
        border: '1px solid #17a2b8',
        background: '#d1ecf1',
      },
    })

    try {
      const response = await fetch('/api/sendMail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: process.env.NEXT_PUBLIC_SMTP_USER,
          subject: 'Response from IFIA Bharat Contact Form',
          text: `
          Name: ${data.name}
          Email: ${data.email}
          Phone: ${data.phone}
          Inquiry: ${data.inquiry}
          Message: ${data.message}
          `,
          html: `
          <h2>Contact Form Submission</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone || 'Not provided'}</p>
          <p><strong>Inquiry Type:</strong> ${data.inquiry}</p>
          <p><strong>Message:</strong> ${data.message}</p>
          `,
        }),
      });

      const responseData = await response.json();
      console.log('Form submitted');
      setCount(prev => prev + 1);
      toast({
        title: 'Form Submitted',
        description: 'Thank you for contacting us. We will get back to you soon.',
        style: {
          border: '1px solid #28a745',
          background: '#d4edda',
        },
      })
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: 'Error',
        description: 'There was an error submitting the form. Please try again later.',
        style: {
          border: '1px solid #dc3545',
          background: '#f8d7da',
        },
      })
    } finally {
      setIsSubmitted(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-6">Contact Form</h2>
        
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone (Optional)</FormLabel>
              <FormControl>
                <Input type="tel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="inquiry"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nature of Inquiry</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="membership">Membership Information</SelectItem>
                  <SelectItem value="program">Program Participation</SelectItem>
                  <SelectItem value="sponsorship">Sponsorship Opportunities</SelectItem>
                  <SelectItem value="mentorship">Mentorship Opportunities</SelectItem>
                  <SelectItem value="general">General Queries</SelectItem>
                  <SelectItem value="partner">Partner With Us</SelectItem>
                  <SelectItem value="volunteer">Volunteer</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full bg-blue-900 hover:bg-yellow-500 transition-colors" disabled={isSubmitted}>
          {isSubmitted ? 'Submitting...' : 'Submit'}
        </Button>
      </form>
    </Form>
  )
}