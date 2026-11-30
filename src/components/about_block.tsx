export default function AboutBlock() {
  const aboutMeText = `	
	  I'm <b>Thomas Campbell</b>, a <i>Site Reliability Engineer</i> based in Austin, TX, working on <b>Oracle Kubernetes Engine</b> at OCI, keeping Kubernetes running smoothly for thousands of customers.
    <br><br>
    I'm driven by an urge to learn, build, and explore. What makes me happy is building systems that are highly available, scalable, and automated, so teams can ship software quickly and reliably. I've spent my career building, deploying, and scaling the applications and infrastructure behind that, and I still love digging into how it all works under the hood.
    <br><br>
    Outside of work, you'll find me coding side projects, lifting, taking pictures, or tinkering with my homelab.
	`


  return (
    <div className="w-full h-fit px-2 lg:px-10 py-2 max-w-full">
      <h2 className="text-2xl underline pb-2"><b>About:</b></h2>
      {/* Description */}
      <div dangerouslySetInnerHTML={{ __html: aboutMeText }}/>
    </div>
  )
}