import { profile } from "@/lib/profile";
export default function EngineeringNotes() {
  return (
    <section id="notes">
      <div className="eyebrow">05 / Learning in public</div>
      <h2>Engineering notes</h2>
      <div className="split">
        <article className="note">
          <h3>When SSH is slow after a reboot</h3>
          <p>
            A slow SSH connection on my Raspberry Pi taught me to ask two
            separate questions. Can I reach the device on the network? Is SSH
            ready to accept a connection?
          </p>
        </article>
        <article className="note">
          <h3>Terminating an EC2 instance can leave resources behind</h3>
          <p>
            During a billing review, I found an IAM instance profile left behind
            after an EC2 instance was terminated. I learned to check access
            permissions separately from the resources driving costs.
          </p>
        </article>
      </div>
      <a href={profile.linkedin}>Follow my learning journey on LinkedIn</a>
    </section>
  );
}
