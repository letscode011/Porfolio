import { Timeline } from "@/components/timeline";

export default function Work() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="work-title">
              Career Journey
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="work-quote">
              "Find a job you enjoy doing, and you will never have to work a day in your life." — Mark Twain
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6" data-testid="work-what-i-do-title">
                What I Do?
              </h2>
              <p className="text-muted-foreground mb-8" data-testid="work-description">
                Experienced Professional, Software Developer with goal to Deliver – On Time – Everytime. 
                I focus on utilizing my skills, learning, and experiences to make better software faster.
              </p>
              
              <div className="grid grid-cols-3 gap-6 text-center" data-testid="work-stats">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">8+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-secondary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">3</div>
                  <div className="text-sm text-muted-foreground">Countries</div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Professional developer at work" 
                className="rounded-xl shadow-lg"
                data-testid="work-hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Timeline />
        </div>
      </section>

      {/* Journey Description */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8" data-testid="journey-description-title">
            From Passionate Gamer to Expert Developer and Beyond
          </h2>
          <div className="space-y-6 text-muted-foreground text-lg" data-testid="journey-description-content">
            <p>
              My earliest memories are filled with pixels and joysticks, fueled by a burning desire to become 
              a part of the magic that brought video games to life. This boyhood dream blossomed into a career 
              spanning over 8 years, with a depth of experience in the fascinating world of web development.
            </p>
            <p>
              Over the course of my journey, I've had the privilege of working in multiple organizations across 
              different cities. This has not only honed my technical skills but also gifted me the ability to 
              navigate diverse environments and cultures.
            </p>
            <p>
              My expertise lies in the realm of modern web technologies, where I've spent years mastering 
              every aspect of full-stack development. This proficiency earned me recognition as a versatile 
              developer amongst my peers.
            </p>
            <p>
              But my passion for creation wasn't confined to traditional web development. My expertise 
              transcended boundaries, extending into fields like cloud computing, DevOps, and mobile 
              app development.
            </p>
            <p>
              My journey is far from over. Each day brings new challenges and opportunities to push the 
              boundaries of my knowledge and expand my creative horizons. With a wealth of experience under 
              my belt and an insatiable thirst for innovation, I'm excited to see what the future holds in 
              the ever-evolving world of technology.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
