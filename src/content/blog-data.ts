export interface BlogPost {
    title: string;
    date: string;
    slug: string;
    tags: string[];
    summary: string;
    content?: string;
  }
  
  export const blogPosts: BlogPost[] = [
    {
      title: "I Spent Too Long in the Future",
      date: "2026-12-10",
      slug: "i-spent-too-long-in-the-future",
      tags: ["REFLECTION", "STARTUPS", "AI"],
      summary: "For most of this year, I wasn't really here. I was in the future. Now I spend three days a week in customer offices.",
      content: `
        It's Thursday morning and I'm sitting at a spare desk in a customer's office.
        Ten or so admin staff around me. Nobody is talking about AGI, data centers or Nvidia chips.
        Even as a tech enthusiast, it's refreshing.
        Because for most of this year, I wasn't really here. I was in the future.

        ** Life in the Future **
        All founders building in AI right now get pulled to the future. When a new model drops and you start asking yourself: What does this lead to in the next two years? Five? What will survive? What won't?
        I spent months in the future. Whiteboards and late night walks talking to myself. If the full potential of what AI promises gets into the hands of the vast majority, what does it mean for builders like me? What does it mean for the users? A storm is coming. That much is clear from the future. How do I position CallCrew so that when the storm clears, we stand tall?
        All of that thinking felt very productive. Well, some of it was.
        A lot of it was a distraction from being present and in the room with the people who need my help the most today.

        ** Four Camps **
        I noticed 4 different camps in the future:
        The first set of campers tell us that SaaS is going to zero. If anyone can describe the software they want and an agent builds it in an afternoon, why pay a monthly fee for someone else's? Everyone will prompt what they need. Every moat becomes a weekend project.
        The second camp are enemies of the first. They tell us if AI makes software cheaper to build, there'll be far more of it, and the winners are whoever owns distribution, data and trust. The code was never the moat.
        The third camp preaches the death of dashboards. Everything will become an agent. You just say what you want and it goes and does it.
        The fourth camp is the most zen in the group. They just tell us to calm down. They say adoption is slower than capability and that is how it has always been. The fact AI might be able to run whole businesses tomorrow does not mean that's when the switch happens. Trust and habits take time.
        Now you probably read all four and some part of you agreed and disagreed to an extent with all four. If so, I am you. But I have chosen a camp for now.

        ** My Camp **
        With CallCrew, I chose to serve the electricians, plumbers and solar installers of this world. They want to work. They want to make more money. That's it.
        None of them get excited about going back and forth with a chatbox, prompting their way to the perfect software and then keeping it running. They don't want to build the tool. They want what the tool gets them.
        They want the phone answered, the job booked, the customer happy, the invoice paid.
        Some of those camps assume everyone wants to become a builder. Most people just want things to work reliably without much thought into the how.
        I went back to the office. Not the CallCrew office. Theirs.
        Now I spend at least three days a week working from customer offices. I watch someone copy the same address into three different systems and I feel it in my chest. The feedback loop is instant. I've never felt closer to product-market fit than I do right now.
      `,
    },
    {
      title: "Tell Me The Truth",
      date: "2026-02-28",
      slug: "tell-me-the-truth",
      tags: ["REFLECTION", "STARTUPS", "CLARITY"],
      summary: "An obsession with clarity has been getting louder. Not the polished kind. The raw, no-filler, say-what-you-mean kind.",
      content: `
        It's another quiet evening, the kind where thoughts run deeper than usual. The kind where "me" and "myself" sit across from each other and talk about what's been happening.
        And lately, what's been happening is this: an obsession with clarity has been getting louder.
        Not the polished kind. Not the rehearsed kind. The raw, no-filler, say-what-you-mean kind. The kind that cuts through and gets to the point before time is wasted on either side.

        ** The First Front: Understanding **
        Building something real means learning constantly, the scope of what you need to hold in your head at any given moment is enormous.
        And I've learned this: the moment someone explains something to me without clarity, I lose ground. I lose time. I build on a shaky foundation and eventually have to tear it back down.
        There's a version of learning that feels productive but isn't. Where you nod along, where the explanation sounds thorough, where the words are technically accurate, but when you go to apply it, you're lost. Because it was never made clear to you, in terms that connected with what you already know.
        So now I've stopped pretending. If I don't understand, I say it plainly. And I go looking for the explanation that doesn't just inform but lands.
        That's become a non-negotiable.

        ** The Second Front: AI Tools **
        This one is worth saying out loud because not enough people say it.
        Claude and tools like it are only genuinely useful when clarity is the starting point. When it's not, they don't just fail to help. They actively make things worse.
        Vague input produces confident-sounding output that sends you in the wrong direction. You ask a fuzzy question, you get a polished answer that fits the fuzz. It sounds right. It reads well. And then you build on it. And then you realise the whole thing was built on an imprecise premise that the tool had no way of pushing back on because you never gave it enough to push back on.
        The tool is only as honest as the clarity you bring to it.

        ** The Third Front: People **
        This one hits differently.
        When you're building a company, you have conversations every day with people who might become customers, investors, partners. And you learn quickly to read the room, not for enthusiasm, but for honesty.
        There's a type of conversation I've started to recognise and quietly dread. The one where someone uses a lot of words to say nothing committed. Where the feedback is warm but formless. Where every follow-up gets met with "interesting" and "let's stay in touch". Where they seem engaged but something in the pattern tells you they were never going to take you seriously from the first hello.
        The worst part isn't the rejection, rejection is clean. The worst part is the time spent in ambiguity, wondering, re-reading messages, adjusting your approach to win over someone who had already made up their mind.
        I'd rather someone tell me the truth.
        Tell me it's not the right fit. Tell me you don't see the market the way I do. I can work with that. I can learn from that. I can move faster.
        The people I've respected most in these conversations are the ones who speak plainly. Who give you a real answer even when a non-answer would be easier. Who treat your time the way they'd want theirs treated.

        ** Where This All Connects **
        Clarity isn't just a communication preference. It's a value system.
        It's how you respect someone's intelligence. It's how you build things that actually work. It's how you make decisions without burning time on noise. It's how you know who's with you and who's just filling space.
        The obsession makes sense to me now. When you're moving fast, building, pitching, learning, deciding. Clarity is the thing that keeps the whole operation honest. Every layer of vagueness is a tax. On your time, your focus, your momentum.
        So ask for it. Demand it, even. From the tools you use, from the people you talk to, from yourself when you sit down to think.
        Tell the truth. Ask for the truth. Build with the truth.
        Everything else is just noise dressed up nicely.
      `,
    },
    {
      title: "How do I Explain",
      date: "2025-12-31",
      slug: "how-do-i-explain",
      tags: ["REFLECTION", "STARTUPS", "TECHNOLOGY"],
      summary: "2025 feels like several lifetimes compressed into twelve months. A year of graduation, building, and doors opening.",
      content: `
        It's December 31st, and I'm sitting here trying to find the words.
        Not because they don't exist, but because 2025 feels like several lifetimes compressed into twelve months. The kind of year that makes you pause and ask: did all of that really happen? To me?
        
        I graduated. That mountain we talked about climbing? We conquered it.
        
        Then things moved fast.
        
        I became a Meta Fellow. I won a couple hackathons. We built the world's first Irish-speaking AI, something that landed us as national finalists. And somewhere along the way, the code stopped being about proving ourselves to interviewers. It became about building things that actually mattered.
        
        In the middle of all that chaos, we started a company. Like, an actual company. With office space and everything. The NDRC pre-accelerator became our crash course in reality and learning to pitch your vision to people who've heard it all before.
        
        Then San Francisco happened. Walking into Y Combinator's office felt like stepping into startup mythology made real. Those walls have seen so many beginnings.
        
        Web Summit came next, and with it, being a Web Summit scholar opened doors I didn't even know existed. I got to shadow Cristiano Amon, Qualcomm's CEO, for an entire day, just watching how someone at that level thinks, moves and decides was inspiring. I met Imogen Heap. Two-time Grammy winner. And now we're collaborating on an AI project together, which still doesn't feel real when I say it out loud. There were founders and execs from Uber, Lovable, Twitter, Pinterest and many more. These conversations didn't just inspire me, they fundamentally changed how I see what's possible.
        
        And through it all, our first ARR milestone. Real revenue. Real traction. Real proof.
        
        How do I explain what this year was?
        
        I'm not sure I can. Not fully. Not yet.
        
        But as the clock counts down to midnight, one word rises above the noise: grateful.
        
        Grateful for the doors that opened. For the people who believed. For the courage to start when we didn't have all the answers.
        
        Here's to 2026. Whatever comes next, we're ready.
        
        Not from scratch. From momentum.
      `,
    },
    {
      title: "Build Season",
      date: "2025-08-07",
      slug: "build-season",
      tags: ["STARTUPS", "TECHNOLOGY", "CREATIVITY"],
      summary: "Summer doesn't always feel like momentum. But this one does.",
      content: `
        Summer doesn't always feel like momentum. But this one does.

        It started with a win. CallCrewAI (formerly Tradesmate) took first place at the NDRC Accelerator Hackathon. What began as a spark of an idea between me and my good friend and co-founder, Adelin, quickly turned into something real. We built it from scratch, no roadmap, just conviction. Now we've got actual users. Real feedback. Paying customers. Every message that says "this helps" is proof we're building something that matters.

        The journey from hackathon pitch to functioning product has been equal parts chaos and clarity. We've learned more than we thought we would about product, about people, and about ourselves. And we're still learning. Every day.

        In parallel, I've been deepening my foundation in production engineering thanks to the MLH Fellowship and mentorship from engineers at Meta. Linux, containerization, monitoring, automation and so on, all the nuts and bolts that make ideas run. It's been humbling and empowering to see how the infrastructure side of tech isn't just the background, it is the stage.

        Meanwhile, Release Day, the other project close to my heart is almost there. 85% done and counting. The vision hasn't changed: it's still about giving independent artists the tools they deserve. Tools that don't feel like workarounds. Tools that understand. I've been pouring everything into it: design, logic, late-night debugging sessions not because I have to, but because I believe in the mission.

        This isn't just about shipping features or chasing trends. It's about building things I wish existed when I needed them. Whether it's a platform for musicians or a smart assistant for service businesses, the common thread is clear:
        Make things that matter. Make things that last.

        Summer's not over, but it's already been one for the books.

        The products are digital.

        But the energy? All human.

        More soon.
      `,
    },
    {
      title: "Me and Myself",
      date: "2025-04-17",
      slug: "Me-And-Myself",
      tags: ["REFLECTION", "PERFORMANCE"],
      summary: "A reflection on where I am now and where I am going.",
      content: `
        It's a quiet evening, the kind where thoughts run deeper than usual. The kind where "me" and "myself" sit across from each other and talk about the journey so far.
A few years ago, we chose the path of gears and gradients, of thermodynamics and tensile stress. Mechanical Engineering. A discipline grounded in logic, defined by motion. And though we walked it with pride, another rhythm played quietly in the background: the click of a keyboard, the soft hum of a terminal window, the satisfaction of solving problems not with spanners, but with syntax.
Now, as final year exams loom on the horizon like the last mountain in a long trek, there's a strange calm. Not because the road was easy but because the next chapter feels true.
This summer, we begin again but not from scratch. From intention.
We'll write code not to finish an assignment or solely to pass an interview, but to understand. To build. To break. To rebuild.

      `,
    },

    {
      title: "Milestones",
      date: "2025-05-07",
      slug: "Milestones",
      tags: ["REFLECTION", "PERFORMANCE"],
      summary: "One chapter ends and another begins.",
      content: `
          It’s another quiet evening. The kind where "me" and "myself" sit together again, but this time, the air feels lighter. The kind of evening where the past few years finally fit into a single, deep breath.

Today, the final expo came and went, a swirl of presentations, handshakes, and the electric buzz of possibility. Mechanical Engineering, once just a phrase on an application form, is now a part of who we are. Every late night, every stubborn equation, every design that refused to work until it did.. they led to this.

But in the background, another song is still playing: the rhythm of code, the hum of ideas wanting to be built. That quiet passion is no longer just a side note; it’s a part of the plan.

The future doesn’t look like a straight road. It looks more like open fields, waiting to be explored. Some paths will need to be paved from scratch. Some will need to be torn up and redrawn. And that’s the exciting part.

We’re not standing at the edge of something anymore. We’re stepping into it.

Not from fear.
Not from pressure.
From excitement.
From choice.

Tomorrow isn’t just another day.
It’s Day One.

      `,
    },

    {
      title: "Roots & Rhythm",
      date: "2025-06-10",
      slug: "roots-and-rhythm",
      tags: ["CREATIVITY", "TECHNOLOGY", "MUSIC"],
      summary: "Where code meets chord progressions.",
      content: `
          Some things don’t show up on a resume, like the late nights teaching myself to play instruments. One chord at a time, no teacher, just intuition and curiosity. Or learning to rap not because I had to, but because something about turning feelings into sound felt like freedom. I wasn’t chasing perfection, just connection. A few songs found their way out. Nothing viral, nothing polished. Just honest.

      Parallel to that was my other fascination: tech. Anyone who’s seen my feed knows it’s been there all along — the building, the breaking, the debugging, the joy of making something work that didn’t before. I’ve always believed that code and creativity aren’t opposites. They’re partners.

      And now, the two threads are finally meeting.

      Release Day isn’t live yet. The app is still under construction. But the vision? That’s very real. It’s about giving artists tools that feel like teammates. Solving the release-day chaos with something intelligent, intuitive, and artist-first. 

      I’m not launching a product just to launch. I’m building something I would’ve needed when I was uploading tracks without a plan. I’m building something for the artist who creates from love, not from label pressure — but still wants a way to do it right.

      This is just the beginning. A web app. A quiet rollout. Maybe even a few bugs (we’ll fix those). But it’s the start of something that blends what I know, what I love, and what I believe can help.

      The interface is digital.
      But the reason is deeply human.

      And that’s why this matters.

      Day One is coming.

      `,
    },
  
  ];
  
