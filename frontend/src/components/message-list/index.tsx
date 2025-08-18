import type { MessageItem } from "@/types/message";
import { List, ListItem, ListItemText, Typography } from "@mui/material";
import type { FC } from "react";

type MessageListProps = {
  items: MessageItem[];
  onClickMessage?: (item: MessageItem) => void;
};

export const MessageList: FC<MessageListProps> = ({
  items,
  onClickMessage,
}) => {
  return (
    <List
      dense
      sx={{
        py: 0,
        "& .MuiListItem-root:nth-of-type(odd)": {
          bgcolor: "action.hover",
        },
        "& .MuiListItem-root:nth-of-type(even)": {
          bgcolor: "transparent",
        },
        "& .MuiListItem-root:hover": {
          bgcolor: "action.selected",
        },
        maxHeight: "80vh",
        overflow: "auto",
      }}
    >
      {items.length > 0 ? (
        items.map((item, index) => (
          <ListItem
            key={index}
            onClick={() => onClickMessage?.(item)}
            sx={{ cursor: "pointer" }}
          >
            <ListItemText
              primary={item.message}
              secondary={new Date(item.timestamp).toLocaleString()}
              slotProps={{
                primary: {
                  noWrap: true,
                  sx: {
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  },
                },
              }}
            />
          </ListItem>
        ))
      ) : (
        <Typography variant="body2" color="text.secondary">
          No signed messages yet.
        </Typography>
      )}
    </List>
  );
};
