import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../stores/hooks";
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { loadHistoryByAddress } from "../../../stores/slices/signatureSlice";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";

export default function HistoryPage() {
  const dispatch = useAppDispatch();
  const { primaryWallet } = useDynamicContext();
  const { history } = useAppSelector((s) => s.signature);

  useEffect(() => {
    if (primaryWallet?.address) {
      dispatch(loadHistoryByAddress(primaryWallet.address));
    }
  }, [dispatch, primaryWallet?.address]);

  if (history.length === 0) {
    return (
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle>Message History</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-tint3">
              No messages yet. Sign your first message to see it here.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Message History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {history.map((msg, index) => (
            <div
              key={msg.id}
              className="rounded-xl border border-gray-tint7 bg-white p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-tint3">
                  #{history.length - index}
                </span>
                <span className="text-xs text-gray-tint3">
                  {new Date(msg.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-gray-tint2 uppercase tracking-wide mb-1.5">
                    Message
                  </p>
                  <div className="bg-blue-tint2 p-3 rounded-lg border border-blue-tint5">
                    <p className="text-sm text-neutral-black whitespace-pre-wrap break-words">
                      {msg.message}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-tint2 uppercase tracking-wide mb-1.5">
                    Signature
                  </p>
                  <div className="bg-gray-tint8 p-3 rounded-lg border border-gray-tint7">
                    <p className="text-xs font-mono text-gray-tint6 break-all">
                      {msg.signature}
                    </p>
                  </div>
                </div>
                {msg.signer && (
                  <div>
                    <p className="text-xs font-semibold text-gray-tint2 uppercase tracking-wide mb-1.5">
                      Signer Address
                    </p>
                    <div className="bg-green-tint6 p-3 rounded-lg border border-green-tint0">
                      <p className="text-xs font-mono text-green-tint1 font-semibold break-all">
                        {msg.signer}
                      </p>
                    </div>
                  </div>
                )}
                {msg.error && (
                  <div>
                    <p className="text-xs font-semibold text-red-tint3 uppercase tracking-wide mb-1.5">
                      Error
                    </p>
                    <div className="bg-red-tint1 p-3 rounded-lg border border-red-tint2">
                      <p className="text-xs text-red-tint3 font-medium">
                        {msg.error}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
