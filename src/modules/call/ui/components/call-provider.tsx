"use client";
import { authClient } from "@/lib/auth-client";
import {generateAvatarUri} from "@/lib/avatar";
import { CallConnect } from "./call-connect";
import { CallLoading } from "./call-loading";

interface Props{
    meetingId:string;
    meetingName:string;
}

export const CallProvider = ({meetingId,meetingName}:Props) => {
    const {data,isPending} =authClient.useSession();
    if(!data || isPending){
        return(
            <CallLoading label="Loading your account…" />
        )
    }
    return(
        <CallConnect
            meetingId={meetingId}
            meetingName={meetingName}
            userId={data.user.id}
            userName={data.user.name}
            userImage={
                data.user.image ??
                generateAvatarUri({seed:data.user.name, variant:"initials"})
            }
        />
    )
}