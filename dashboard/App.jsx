import React from 'react';
import { MantineProvider, Container, Title, Paper, Table, Badge, Group, Text, Grid, Card, Button } from '@mantine/core';
import { IconTrophy, IconLeaf, IconUsers } from '@tabler/icons-react';

// MOCK DATA: Simulating the 40 candidates and their AI scores
const sampleData = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `Candidate ${i + 1}`,
  experience: Math.floor(Math.random() * 10) + 2,
  crisis: Math.floor(Math.random() * 30) + 70,
  sustainability: Math.floor(Math.random() * 30) + 70,
  motivation: Math.floor(Math.random() * 30) + 70,
})).map(c => ({ 
    ...c, 
    average: ((c.crisis + c.sustainability + c.motivation) / 3).toFixed(1) 
  }))
  .sort((a, b) => b.average - a.average);

function App() {
  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <Container size="lg" py="xl">
        <Title order={1} mb="xl" align="center">♻️ Recycling Line Manager Hiring Dashboard</Title>
        
        <Grid>
          {/* LEADERBOARD SECTION */}
          <Grid.Col span={8}>
            <Paper shadow="sm" p="md" withBorder>
              <Title order={3} mb="md">🏆 Top Candidates Leaderboard</Title>
              <Table striped highlightOnHover>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Name</th>
                    <th>Exp (Yrs)</th>
                    <th>Crisis Mgmt</th>
                    <th>Sustainability</th>
                    <th>Motivation</th>
                    <th>Avg Score</th>
                  </tr>
                </thead>
                <tbody>
                  {sampleData.map((candidate, index) => (
                    <tr key={candidate.id}>
                      <td>{index + 1}</td>
                      <td><Text weight={500}>{candidate.name}</Text></td>
                      <td>{candidate.experience}</td>
                      <td><Badge color={candidate.crisis > 90 ? 'green' : 'blue'}>{candidate.crisis}</Badge></td>
                      <td><Badge color="teal">{candidate.sustainability}</Badge></td>
                      <td><Badge color="orange">{candidate.motivation}</Badge></td>
                      <td><Text weight={700} color="grape">{candidate.average}</Text></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Paper>
          </Grid.Col>

          {/* METRICS & HEATMAP VISUALIZATION */}
          <Grid.Col span={4}>
            <Paper shadow="sm" p="md" withBorder mb="md">
              <Title order={4} mb="sm">Quick Actions</Title>
              <Button fullWidth leftIcon={<IconUsers />} mb="xs" variant="light">View All 40 Profiles</Button>
              <Button fullWidth leftIcon={<IconLeaf />} color="green" variant="light">Export Sustainability Report</Button>
            </Paper>
            
            <Card shadow="sm" p="lg" radius="md" withBorder>
              <Card.Section withBorder inheritPadding py="xs">
                <Group position="apart">
                  <Text weight={500}>Top Performer</Text>
                  <Badge color="pink" variant="light">#1 Ranked</Badge>
                </Group>
              </Card.Section>
              <Text mt="sm" color="dimmed" size="sm">
                Highest scores in Crisis Management and Safety Protocols.
              </Text>
              <Group mt="md">
                <IconTrophy size={40} color="gold" />
                <div>
                  <Text weight={700} size="xl">{sampleData[0].name}</Text>
                  <Text size="xs" color="dimmed">Score: {sampleData[0].average}</Text>
                </div>
              </Group>
            </Card>
          </Grid.Col>
        </Grid>
      </Container>
    </MantineProvider>
  );
}

export default App;
