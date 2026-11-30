export default function AboutBlock() {
  const aboutMeText = `	
	  I am <b>Thomas Campbell</b>, a <i>Site Reliability Engineer</i> based in Austin, TX, working on the <b>Oracle Kubernetes Engine</b> at OCI.
    <br><br>
    I find myself driven by an urge to learn, build, create, and explore. Building highly available, scalable, and automated systems that enable teams to deliver software efficiently and reliably is what makes me tick.
    I have spent my career building, deploying, maintaining, and scaling robust applications, systems, and services. I find myself facinated by highly available systems and getting hands on to see how Infrastructure and servies work.
    <br><br> 
    In my free time I code side projects, lift, take pictures, and work on my homelab.
	`


  return (
    <div className="w-full h-fit px-2 lg:px-10 py-2 max-w-full">
      <h2 className="text-2xl underline pb-2"><b>About:</b></h2>
      {/* Description */}
      <div dangerouslySetInnerHTML={{ __html: aboutMeText }}/>
    </div>
  )
}