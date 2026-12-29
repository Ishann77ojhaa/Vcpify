import { UserIcon } from "lucide-react"

const SessionParticipantsTab = ({participants = [], host}) => {
    if(participants.length === 0 ){
        return (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-sm py-12"> 
                <UserIcon className="w-8 h-8 mb-2 text-slate-300" />
                <p>No Participants was Recorded!!</p>
            </div>
        )
    }

const hostId = host?.id;
  return (
    <div className="space-y-2.5">
       {participants.map((p, idx)=>{
        const participantUserId = p.user?.id || p.user;
        const isHost = Boolean(hostId && participantUserId && participantUserId.toString() === hostId.toString());
        return (
            <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-cyan-50 border border-cyan-200
                    text-primary font-bold flex items-center justify-center text-sm">
                    {p.name ? p.name.chatAt(0).toUpperCase() : "?" }</div>
                </div>
                <span> </span>
                </div>
        )
})}
    </div>
  )
}

export default SessionParticipantsTab