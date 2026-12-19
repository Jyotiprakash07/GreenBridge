'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const { toast } = useToast();
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  const onSubmit = () => {
    toast({ title: 'Message sent', description: "Thanks for reaching out. We'll get back to you soon." });
    form.reset();
  };

  return (
    <div className="container max-w-7xl py-8 sm:py-12 px-4">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold sm:text-4xl">Contact Us</h1>
        <p className="mt-2 text-muted-foreground">Questions about our products or sustainability? We&apos;d love to hear from you.</p>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="space-y-6 md:col-span-1">
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-primary/10 p-3 text-primary"><Mail className="h-5 w-5" /></div>
            <div><h3 className="font-semibold">Email</h3><p className="text-muted-foreground">hello@greenbridge.example</p></div>
          </div>
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-primary/10 p-3 text-primary"><Phone className="h-5 w-5" /></div>
            <div><h3 className="font-semibold">Phone</h3><p className="text-muted-foreground">+1 (555) 123-4567</p></div>
          </div>
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-primary/10 p-3 text-primary"><MapPin className="h-5 w-5" /></div>
            <div><h3 className="font-semibold">Address</h3><p className="text-muted-foreground">123 Green Street, Eco City</p></div>
          </div>
        </div>
        <Card className="md:col-span-2">
          <CardHeader><CardTitle className="font-headline text-2xl">Send us a message</CardTitle></CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem><FormLabel>Message</FormLabel><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit">Send Message</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
