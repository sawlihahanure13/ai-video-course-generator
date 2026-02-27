"use client"
import React, { useState } from 'react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Loader2, Send } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { QUICK_VIDEO_SUGGESTIONS } from '@/data/constant'
import axios from 'axios'
import { toast } from 'sonner'
import { SignInButton, useUser } from '@clerk/nextjs'

function Hero() {

  const [userInput, setUserInput] = useState('');
  const [type, setType] = useState('full-course');
  const [loading, setLoading] = useState(false);
  const { user } = useUser();

  const GenerateCourseLayout = async () => { const toastId = toast.loading('Generating course layout...');
    const courseId=await crypto.randomUUID();
    try {
      setLoading(true);
      

      const result = await axios.post('/api/generate-course-layout', {
        userInput,
        type,
        courseId:courseId
      });

      console.log(result.data);

      toast.success('Course layout generated successfully!', 
        { id: toastId });
        // navigate to course editor page
    } catch (e) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex items-center flex-col mt-20'>

      <div>
        <h2 className='text-4xl font-bold'>
          Learn Smarter with <span className='text-primary'>AI Video Courses</span>
        </h2>
        <p className='text-center text-gray-500 mt-3 text-xl'>
          Turn Any Topic into a Complete Course
        </p>
      </div>

      <div className="grid w-full max-w-xl mt-5 gap-6 bg-white z-10">
        <InputGroup>
          <InputGroupTextarea
            className="min-h-24 w-full resize-none rounded-2xl bg-white px-3 py-2.5"
            placeholder="Enter your course topic..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          />

          <InputGroupAddon align="block-end">

            <Select onValueChange={(value) => setType(value)}>
              <SelectTrigger className="w-45">
                <SelectValue placeholder="Full Course" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="full-course">Full Course</SelectItem>
                  <SelectItem value="quick-explain-video">Quick Explain Video</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

            {user ? (
              <InputGroupButton
                className="ml-auto"
                size="icon-sm"
                variant="default"
                onClick={GenerateCourseLayout}
                disabled={loading}
              >
                {loading ? <Loader2 className="animate-spin" /> : <Send />}
              </InputGroupButton>
            ) : (
              <SignInButton mode='modal'>
                <InputGroupButton
                  className="ml-auto"
                  size="icon-sm"
                  variant="default"
                >
                  <Send />
                </InputGroupButton>
              </SignInButton>
            )}

          </InputGroupAddon>
        </InputGroup>
      </div>

      <div className='flex gap-5 mt-5 max-w-3xl flex-wrap justify-center z-10'>
        {QUICK_VIDEO_SUGGESTIONS.map((suggestion, index) => (
          <h2
            key={index}
            onClick={() => setUserInput(suggestion?.prompt)}
            className='border rounded-2xl cursor-pointer px-2 p-1 text-sm bg-white'
          >
            {suggestion.title}
          </h2>
        ))}
      </div>

    </div>
  )
}

export default Hero