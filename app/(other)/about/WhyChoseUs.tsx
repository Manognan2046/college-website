import React from 'react'
import ScrollFadeIn from '@/app/animations/ScrollFadeIn'
const WhyChoseUs = () => {
  return (
    <>
    <div className="flex-1 bg-background p-8">
        <div className="container mx-auto">
          <ScrollFadeIn><h2 className="text-3xl font-bold text-center mb-8">
            Why Choose Us?
          </h2></ScrollFadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg border myHoverColor">
              <ScrollFadeIn><h3 className="text-xl font-semibold mb-4">
                Academic Excellence
              </h3>
              <p className="text-muted-foreground">
                Our rigorous academic programs are designed to challenge and
                inspire students to achieve their full potential.
              </p></ScrollFadeIn>
            </div>
            <div className="text-center p-6 rounded-lg border myHoverColor">
              <ScrollFadeIn><h3 className="text-xl font-semibold mb-4">Expert Faculty</h3>
              <p className="text-muted-foreground">
                Learn from distinguished professors and industry experts who
                bring real-world experience to the classroom.
              </p></ScrollFadeIn>
            </div>
            <div className="text-center p-6 rounded-lg border myHoverColor">
              <ScrollFadeIn><h3 className="text-xl font-semibold mb-4">Modern Facilities</h3>
              <p className="text-muted-foreground">
                Study in state-of-the-art facilities with cutting-edge
                technology and resources for optimal learning.
              </p></ScrollFadeIn>
            </div>
          </div>
        </div>
      </div>
      </>
  )
}

export default WhyChoseUs