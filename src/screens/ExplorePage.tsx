import React from "react";
import { ScrollView, View, Text, Dimensions } from "react-native";
import RenderHTML from "react-native-render-html";
import { usePosts } from "@storage/hooks/usePosts";

const { width } = Dimensions.get("window");

export default function ExploreScreen() {
  const { posts, loading, error } = usePosts();

  if (loading) return <Text>Loading posts...</Text>;
  if (error) return <Text>Error loading posts: {error}</Text>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#f4f4f4" }}>
      {posts.map((post) => (
        <View
          key={post.id}
          style={{
            margin: 12,
            padding: 16,
            backgroundColor: "white",
            borderRadius: 12,
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowRadius: 6,
            elevation: 3,
          }}
        >
          {/* Post Title */}
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              marginBottom: 8,
              color: "#222",
            }}
          >
            {post.title.rendered}
          </Text>

          {/* Post Content */}
          <RenderHTML
            contentWidth={width - 64}
            source={{ html: post.content.rendered }}
          />
        </View>
      ))}
    </ScrollView>
  );
}
