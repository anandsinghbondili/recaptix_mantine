"use client";

import {
  Card,
  Text,
  TextInput,
  Grid,
  Group,
  Button,
  PasswordInput,
  Select,
  Checkbox,
  Radio,
  Switch,
  Textarea,
  NumberInput,
  MultiSelect,
  Chip,
  Rating,
  Slider,
  FileInput,
  Title,
  Divider,
} from "@mantine/core";
import React, { useState } from "react";

const SampleForm = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);
  const [gender, setGender] = useState("");
  const [newsletter, setNewsletter] = useState(false);
  const [experience, setExperience] = useState(0);
  const [rating, setRating] = useState(0);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const countryData = [
    { value: "us", label: "United States" },
    { value: "ca", label: "Canada" },
    { value: "uk", label: "United Kingdom" },
    { value: "au", label: "Australia" },
    { value: "de", label: "Germany" },
    { value: "fr", label: "France" },
    { value: "in", label: "India" },
    { value: "jp", label: "Japan" },
  ];

  const skillsData = [
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "react", label: "React" },
    { value: "nextjs", label: "Next.js" },
    { value: "nodejs", label: "Node.js" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "csharp", label: "C#" },
  ];

  const handleSubmit = () => {
    console.log({
      selectedCountry,
      selectedHobbies,
      gender,
      newsletter,
      experience,
      rating,
      selectedSkills,
    });
  };

  return (
    <>
      <Card className="max-w-4xl mx-auto mt-10 p-8">
        <Card.Section mb="lg" p="md">
          <Title order={2} ta="center" c="blue">
            User Registration Form
          </Title>
          <Text ta="center" c="dimmed" size="sm">
            Please fill out all the required information
          </Text>
        </Card.Section>

        <Card.Section p="md">
          <Grid>
            {/* Personal Information */}
            <Grid.Col span={12}>
              <Title order={4} mb="md">
                Personal Information
              </Title>
            </Grid.Col>

            <Grid.Col span={6}>
              <TextInput
                label="First Name"
                placeholder="Enter your first name"
                required
                withAsterisk
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <TextInput
                label="Last Name"
                placeholder="Enter your last name"
                required
                withAsterisk
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <TextInput
                label="Email"
                placeholder="Enter your email"
                type="email"
                required
                withAsterisk
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <TextInput
                label="Phone"
                placeholder="Enter your phone number"
                type="tel"
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <PasswordInput
                label="Password"
                placeholder="Enter a secure password"
                required
                withAsterisk
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <PasswordInput
                label="Confirm Password"
                placeholder="Confirm your password"
                required
                withAsterisk
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <TextInput
                label="Date of Birth"
                placeholder="Select your birth date"
                type="date"
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <Select
                label="Country"
                placeholder="Select your country"
                data={countryData}
                value={selectedCountry}
                onChange={setSelectedCountry}
                searchable
              />
            </Grid.Col>

            {/* Gender Selection */}
            <Grid.Col span={12}>
              <Text size="sm" fw={500} mb="xs">
                Gender
              </Text>
              <Radio.Group value={gender} onChange={setGender}>
                <Group>
                  <Radio value="male" label="Male" />
                  <Radio value="female" label="Female" />
                  <Radio value="other" label="Other" />
                  <Radio value="prefer-not-to-say" label="Prefer not to say" />
                </Group>
              </Radio.Group>
            </Grid.Col>

            <Divider my="md" />

            {/* Professional Information */}
            <Grid.Col span={12}>
              <Title order={4} mb="md">
                Professional Information
              </Title>
            </Grid.Col>

            <Grid.Col span={6}>
              <NumberInput
                label="Years of Experience"
                placeholder="Enter years of experience"
                min={0}
                max={50}
                value={experience}
                onChange={(value) => setExperience(value as number)}
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <Select
                label="Job Title"
                placeholder="Select your job title"
                data={[
                  { value: "developer", label: "Software Developer" },
                  { value: "designer", label: "UI/UX Designer" },
                  { value: "manager", label: "Project Manager" },
                  { value: "analyst", label: "Business Analyst" },
                  { value: "other", label: "Other" },
                ]}
              />
            </Grid.Col>

            <Grid.Col span={12}>
              <MultiSelect
                label="Technical Skills"
                placeholder="Select your technical skills"
                data={skillsData}
                value={selectedSkills}
                onChange={setSelectedSkills}
                searchable
              />
            </Grid.Col>

            <Grid.Col span={12}>
              <Textarea
                label="Professional Summary"
                placeholder="Tell us about your professional background..."
                minRows={3}
                maxRows={6}
              />
            </Grid.Col>

            <Divider my="md" />

            {/* Preferences & Interests */}
            <Grid.Col span={12}>
              <Title order={4} mb="md">
                Preferences & Interests
              </Title>
            </Grid.Col>

            <Grid.Col span={12}>
              <Text size="sm" fw={500} mb="xs">
                Hobbies & Interests
              </Text>
              <Chip.Group
                multiple
                value={selectedHobbies}
                onChange={setSelectedHobbies}
              >
                <Group>
                  <Chip value="reading">Reading</Chip>
                  <Chip value="sports">Sports</Chip>
                  <Chip value="music">Music</Chip>
                  <Chip value="travel">Travel</Chip>
                  <Chip value="cooking">Cooking</Chip>
                  <Chip value="photography">Photography</Chip>
                  <Chip value="gaming">Gaming</Chip>
                  <Chip value="art">Art</Chip>
                </Group>
              </Chip.Group>
            </Grid.Col>

            <Grid.Col span={6}>
              <Text size="sm" fw={500} mb="xs">
                Overall Experience Rating
              </Text>
              <Rating value={rating} onChange={setRating} size="lg" />
            </Grid.Col>

            <Grid.Col span={6}>
              <Text size="sm" fw={500} mb="xs">
                Salary Expectation (in thousands)
              </Text>
              <Slider
                min={30}
                max={200}
                step={10}
                marks={[
                  { value: 30, label: "$30K" },
                  { value: 100, label: "$100K" },
                  { value: 200, label: "$200K" },
                ]}
                defaultValue={60}
              />
            </Grid.Col>

            <Grid.Col span={12}>
              <FileInput
                label="Upload Resume"
                placeholder="Choose your resume file"
                accept=".pdf,.doc,.docx"
              />
            </Grid.Col>

            <Divider my="md" />

            {/* Preferences */}
            <Grid.Col span={12}>
              <Title order={4} mb="md">
                Communication Preferences
              </Title>
            </Grid.Col>

            <Grid.Col span={12}>
              <Group>
                <Checkbox
                  label="I agree to the Terms and Conditions"
                  required
                />
              </Group>
            </Grid.Col>

            <Grid.Col span={12}>
              <Group>
                <Switch
                  label="Subscribe to newsletter"
                  checked={newsletter}
                  onChange={(event) =>
                    setNewsletter(event.currentTarget.checked)
                  }
                />
              </Group>
            </Grid.Col>

            <Grid.Col span={12}>
              <Group>
                <Checkbox label="Send me promotional emails" />
                <Checkbox label="Send me SMS notifications" />
                <Checkbox label="Allow cookies for better experience" />
              </Group>
            </Grid.Col>

            {/* Submit Section */}
            <Grid.Col span={12}>
              <Divider my="lg" />
              <Group justify="space-between" mt="xl">
                <Button variant="outline" size="md">
                  Clear Form
                </Button>
                <Group>
                  <Button variant="light" size="md">
                    Save as Draft
                  </Button>
                  <Button variant="filled" size="md" onClick={handleSubmit}>
                    Submit Registration
                  </Button>
                </Group>
              </Group>
            </Grid.Col>
          </Grid>
        </Card.Section>
      </Card>
    </>
  );
};

export default SampleForm;
