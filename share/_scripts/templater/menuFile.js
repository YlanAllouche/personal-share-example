function getMenuItems(tp) {
  let menuitems = [
    {
      key: "n",
      name: "New fleeting",
      action: async () => {
        await tp.user.newFleetingNote(tp);
        return;
      },
    },
    {
      key: "a",
      name: "New Area",
      action: async () => {
        await tp.user.newArea(tp);
        return;
      },
    },
    {
      key: "p",
      name: "New project",
      action: async () => {
        await tp.user.newProject(tp);
        return;
      },
    },
    {
      key: "m",
      name: "New Material Note",
      action: async () => {
        await tp.user.newMaterial(tp);
        return;
      },
    },
    {
      key: "j",
      name: "New Jot",
      action: async () => {
        await tp.user.newJotJournal(tp);
        return;
      },
    },
    {
      key: "s",
      name: "New Url to sort later",
      action: async () => {
        await tp.user.newSortJournal(tp);
        return;
      },
    },
    {
      key: "G",
      name: "New generic note",
      action: async () => {
        await tp.user.createGeneric(tp);
        return;
      },
    },
    {
      key: "t",
      name: "New topic note",
      action: async () => {
        await tp.user.createTopic(tp);
        return;
      },
    },
    {
      key: "i",
      name: "New generic repo",
      action: async () => {
        await tp.user.newRepos(tp);
        return;
      },
    },
  ];
  let result = tp.user.hydra(menuitems);
  return result;
}
module.exports = getMenuItems;
