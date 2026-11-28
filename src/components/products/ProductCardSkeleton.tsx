"use client";

import { Box, Card, Skeleton, Stack } from "@mui/material";

export default function ProductCardSkeleton() {
  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        p: 1.5,
        borderRadius: 2,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      {/*  image */}
      <Skeleton
        variant="rounded"
        animation="wave"
        height={200}
        sx={{
          width: "100%",
          aspectRatio: "1 / 1",
          borderRadius: 2,
          mb: 2,
        }}
      />

      {/* categories */}
      <Skeleton
        variant="text"
        animation="wave"
        width="35%"
        height={18}
      />

      {/* title */}
      <Skeleton
        variant="text"
        animation="wave"
        width="90%"
        height={25}
      />

      <Skeleton
        variant="text"
        animation="wave"
        width="65%"
        height={22}
      />

      {/* score */}
      <Stack
        direction="row"
        sx={{
        alignItems:"center",
        gap:1,
        mt: 1 
        }}
      >
        <Skeleton
          variant="text"
          animation="wave"
          width={65}
          height={20}
        />

        <Skeleton
          variant="text"
          animation="wave"
          width={40}
          height={20}
        />
      </Stack>

      <Box sx={{ flexGrow: 1, minHeight: 12 }} />

      {/* price */}
      <Stack
        direction="row"
        sx={{ 
        justifyContent:"space-between",
        alignItems:"center",
        mt: 1 }}
      >
        <Skeleton
          variant="text"
          animation="wave"
          width={80}
          height={28}
        />

        <Skeleton
          variant="rounded"
          animation="wave"
          width={55}
          height={24}
          sx={{ borderRadius: 1 }}
        />
      </Stack>
    </Card>
  );
}